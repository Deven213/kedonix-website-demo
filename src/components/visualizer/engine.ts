import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { GTAOPass } from "three/examples/jsm/postprocessing/GTAOPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib.js";
import { productBySlug, type Product } from "@/data/site";
import { ROOM_HEIGHT, ROOMS, TILED_HEIGHT, createMaterials, roomById, type RoomId, type RoomSpec } from "./rooms";
import { buildSurface, finishOf, type SurfaceTextures } from "./tiles";

export type Surface = "wall" | "floor";
export type Quality = "high" | "low";

const WINDOW = { z0: -1.15, z1: 0.35, y0: 0.75, y1: 2.35 }; // opening in the left wall

function skyTexture() {
  const c = document.createElement("canvas");
  c.width = 16;
  c.height = 256;
  const g = c.getContext("2d")!;
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, "#bcd6ea");
  grad.addColorStop(0.55, "#eef3f1");
  grad.addColorStop(0.62, "#9fb59a");
  grad.addColorStop(1, "#6f8a66");
  g.fillStyle = grad;
  g.fillRect(0, 0, 16, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const FinishShader = {
  uniforms: { tDiffuse: { value: null as THREE.Texture | null }, vignette: { value: 0.22 }, grain: { value: 0.022 } },
  vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float vignette; uniform float grain; varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 d = vUv - 0.5;
      c.rgb *= 1.0 - vignette * smoothstep(0.25, 0.85, dot(d, d) * 2.2);
      c.rgb += (hash(gl_FragCoord.xy) - 0.5) * grain;
      gl_FragColor = c;
    }`,
};

let rectLightsReady = false;

/** A real-time interior: room shell with tiled wall and floor surfaces, furniture, sun, sky and reflections. */
export class RoomEngine {
  readonly renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(50, 16 / 10, 0.05, 60);
  private composer: EffectComposer | null = null;
  private gtao: GTAOPass | null = null;
  private materials = createMaterials();
  private room: RoomSpec = ROOMS[0];
  private shell = new THREE.Group();
  private furniture = new THREE.Group();
  private sun: THREE.DirectionalLight;
  private reflector: Reflector | null = null;
  private wallMat: THREE.MeshPhysicalMaterial;
  private sideMat: THREE.MeshPhysicalMaterial;
  private floorMat: THREE.MeshPhysicalMaterial;
  private textures: Record<"back" | "side" | "floor", SurfaceTextures | null> = { back: null, side: null, floor: null };
  private products: Partial<Record<Surface, Product>> = {};
  private tokens: Record<Surface, number> = { wall: 0, floor: 0 };
  private parallax = { x: 0, y: 0 };
  private size = { w: 1, h: 1 };
  private disposed = false;

  constructor(
    private canvas: HTMLCanvasElement,
    private quality: Quality,
  ) {
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: quality === "low", powerPreference: "high-performance" }));
    r.setPixelRatio(Math.min(window.devicePixelRatio, quality === "high" ? 2 : 1.5));
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 0.92;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.VSMShadowMap; // soft-edged shadows, like a real sun through a window
    if (!rectLightsReady) {
      RectAreaLightUniformsLib.init();
      rectLightsReady = true;
    }

    // soft image-based light and reflections from a neutral studio environment
    const pmrem = new THREE.PMREMGenerator(r);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.3;
    pmrem.dispose();
    this.scene.background = new THREE.Color(0x1e2e28);

    this.scene.add(new THREE.HemisphereLight(0xe4edf5, 0x8f8270, 0.24));
    const sun = (this.sun = new THREE.DirectionalLight(0xfff0d8, 5.6));
    sun.castShadow = true;
    sun.shadow.mapSize.set(quality === "high" ? 2048 : 1024, quality === "high" ? 2048 : 1024);
    Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 0.5, far: 18 });
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.02;
    sun.shadow.radius = 5;
    sun.shadow.blurSamples = 16;
    this.scene.add(sun, sun.target);

    const mat = () => new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.5 });
    this.wallMat = mat();
    this.sideMat = mat();
    this.floorMat = mat();

    this.scene.add(this.shell, this.furniture);
  }

  setSize(w: number, h: number) {
    this.size = { w, h };
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.fov = w / h < 1.25 ? 62 : 50;
    this.camera.updateProjectionMatrix();
    this.applyLens();
    if (this.quality === "high") {
      if (!this.composer) {
        const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4 });
        this.composer = new EffectComposer(this.renderer, rt);
        this.composer.addPass(new RenderPass(this.scene, this.camera));
        this.gtao = new GTAOPass(this.scene, this.camera, w, h);
        this.gtao.blendIntensity = 0.85;
        this.gtao.updateGtaoMaterial({ radius: 0.35, distanceExponent: 1, thickness: 1, scale: 1 });
        this.composer.addPass(this.gtao);
        // only the brightest highlights (lamps, sunlit glass) glow, softly
        this.composer.addPass(new UnrealBloomPass(new THREE.Vector2(w, h), 0.12, 0.4, 0.97));
        this.composer.addPass(new OutputPass());
        this.composer.addPass(new ShaderPass(FinishShader));
      }
      this.composer.setPixelRatio(this.renderer.getPixelRatio());
      this.composer.setSize(w, h);
    }
    this.reflector?.getRenderTarget().setSize(Math.round(w * 0.75), Math.round(h * 0.75));
  }

  /** Builds a room; wall and floor keep the tiles already chosen (or take the room's own) */
  async setRoom(id: RoomId, wall?: Product, floor?: Product) {
    this.room = roomById(id);
    this.disposeGroup(this.shell);
    this.disposeGroup(this.furniture);
    this.buildShell();
    this.furniture.add(this.room.build(this.materials));
    this.placeCamera();
    await Promise.all([
      this.setTile("wall", wall ?? productBySlug(this.room.wall)!),
      this.setTile("floor", floor ?? productBySlug(this.room.floor)!),
    ]);
  }

  /** Lays a tile on the wall (back + side walls) or the floor, at its true size */
  async setTile(surface: Surface, product: Product) {
    const token = ++this.tokens[surface];
    const { w, d } = this.room;
    const aniso = this.renderer.capabilities.getMaxAnisotropy();
    if (surface === "wall") {
      const [back, side] = await Promise.all([
        buildSurface(product, "wall", [w * 1000, TILED_HEIGHT * 1000], aniso),
        buildSurface(product, "wall", [d * 1000, TILED_HEIGHT * 1000], aniso),
      ]);
      if (token !== this.tokens.wall || this.disposed) return void [back, side].forEach(t => this.disposeTex(t));
      this.swapTex("back", back, this.wallMat, product);
      this.swapTex("side", side, this.sideMat, product);
    } else {
      const tex = await buildSurface(product, "floor", [w * 1000, d * 1000], aniso);
      if (token !== this.tokens.floor || this.disposed) return void this.disposeTex(tex);
      this.swapTex("floor", tex, this.floorMat, product);
      // glossy and polished floors pick up a real mirror reflection; matt floors do not
      const { reflect } = finishOf(product);
      this.floorMat.transparent = reflect > 0;
      this.floorMat.opacity = 1 - reflect;
      this.floorMat.depthWrite = true;
      if (this.reflector) this.reflector.visible = reflect > 0;
    }
    this.products[surface] = product;
  }

  current(surface: Surface) {
    return this.products[surface];
  }

  setParallax(x: number, y: number) {
    this.parallax = { x, y };
    this.placeCamera();
  }

  render() {
    if (this.disposed) return;
    if (this.composer) this.composer.render();
    else this.renderer.render(this.scene, this.camera);
  }

  /** The current frame as an image (rendered immediately so the drawing buffer is current) */
  snapshot(type = "image/jpeg", quality = 0.88) {
    this.render();
    return this.canvas.toDataURL(type, quality);
  }

  /** Renders the room as it was designed (its own tiles) and returns the image; the selection is restored */
  async snapshotOriginal() {
    const keep = { ...this.products };
    await Promise.all([this.setTile("wall", productBySlug(this.room.wall)!), this.setTile("floor", productBySlug(this.room.floor)!)]);
    const shot = this.snapshot();
    await Promise.all([keep.wall && this.setTile("wall", keep.wall), keep.floor && this.setTile("floor", keep.floor)]);
    this.render();
    return shot;
  }

  /** Small previews of every room with its own tiles (for the room selector); the current room is restored */
  async previews(w: number, h: number) {
    const current = this.room.id;
    const keep = { ...this.products };
    const full = { ...this.size };
    this.setSize(w, h);
    const out: Partial<Record<RoomId, string>> = {};
    for (const r of ROOMS) {
      await this.setRoom(r.id);
      out[r.id] = this.snapshot("image/jpeg", 0.8);
    }
    this.setSize(full.w, full.h);
    await this.setRoom(current, keep.wall, keep.floor);
    this.render();
    return out;
  }

  /** Screen position (0–1) of a surface's hotspot anchor */
  project(surface: Surface) {
    const v = new THREE.Vector3(...this.room.hotspots[surface]).project(this.camera);
    return { x: (v.x + 1) / 2, y: (1 - v.y) / 2 };
  }

  dispose() {
    this.disposed = true;
    this.disposeGroup(this.shell);
    this.disposeGroup(this.furniture);
    (Object.keys(this.textures) as (keyof typeof this.textures)[]).forEach(k => this.disposeTex(this.textures[k]));
    Object.values(this.materials).forEach(m => {
      (m as THREE.MeshStandardMaterial).map?.dispose();
      m.dispose();
    });
    [this.wallMat, this.sideMat, this.floorMat].forEach(m => m.dispose());
    this.scene.environment?.dispose();
    this.gtao?.dispose();
    this.composer?.dispose();
    this.renderer.dispose();
  }

  // ---------- internals ----------

  /**
   * Architectural "two-point" perspective: the camera stays level (so verticals stay vertical, as in
   * interior photography) and the lens is shifted down to frame more floor, like a shift lens.
   */
  private applyLens() {
    const e = this.camera.projectionMatrix.elements;
    e[9] = this.camera.aspect < 1.25 ? -0.32 : -0.26;
    this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert();
  }

  private placeCamera() {
    const { d } = this.room;
    const x = 0.2 + this.parallax.x * 0.16, y = 1.32 - this.parallax.y * 0.05, z = d / 2 - 0.15;
    this.camera.position.set(x, y, z);
    this.camera.lookAt(x * 0.6, y, z - 1); // level: no tilt
    this.camera.updateMatrixWorld();
    this.sun.position.set(-this.room.w / 2 - 3.6, 3.5, -0.2);
    this.sun.target.position.set(0.7, 0, -0.7);
  }

  private swapTex(slot: "back" | "side" | "floor", tex: SurfaceTextures, mat: THREE.MeshPhysicalMaterial, product: Product) {
    this.disposeTex(this.textures[slot]);
    this.textures[slot] = tex;
    const f = finishOf(product);
    mat.map = tex.map;
    mat.bumpMap = tex.bump;
    mat.bumpScale = tex.bump ? 1.2 : 0;
    mat.roughness = f.roughness;
    mat.clearcoat = f.clearcoat;
    mat.clearcoatRoughness = 0.04;
    mat.needsUpdate = true;
  }

  private disposeTex(t: SurfaceTextures | null | undefined) {
    t?.map.dispose();
    t?.bump?.dispose();
  }

  private disposeGroup(g: THREE.Group) {
    g.traverse(o => {
      if ((o as Reflector).isReflector) (o as Reflector).dispose();
      else if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).geometry.dispose();
    });
    if (this.reflector && this.reflector.parent === g) this.reflector = null;
    g.clear();
  }

  private buildShell() {
    const { w, d } = this.room;
    const H = ROOM_HEIGHT, T = TILED_HEIGHT;
    const m = this.materials;
    const s = this.shell;
    const plane = (pw: number, ph: number, mat: THREE.Material) => {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), mat);
      mesh.receiveShadow = true;
      return mesh;
    };

    // floor (tiled) — with a mirror under it for glossy finishes
    const floor = plane(w, d, this.floorMat);
    floor.rotation.x = -Math.PI / 2;
    s.add(floor);
    const reflector = new Reflector(new THREE.PlaneGeometry(w, d), {
      textureWidth: Math.round(this.size.w * 0.75),
      textureHeight: Math.round(this.size.h * 0.75),
      color: 0x8a8a8a,
    });
    reflector.rotation.x = -Math.PI / 2;
    reflector.position.y = -0.002;
    s.add(reflector);
    this.reflector = reflector;

    // back wall: tiled to 2.4 m, plaster above
    const back = plane(w, T, this.wallMat);
    back.position.set(0, T / 2, -d / 2);
    s.add(back);
    const backTop = plane(w, H - T, m.plaster);
    backTop.position.set(0, T + (H - T) / 2, -d / 2);
    s.add(backTop);

    // right wall: tiled
    const side = plane(d, T, this.sideMat);
    side.rotation.y = -Math.PI / 2;
    side.position.set(w / 2, T / 2, 0);
    s.add(side);
    const sideTop = plane(d, H - T, m.plaster);
    sideTop.rotation.y = -Math.PI / 2;
    sideTop.position.set(w / 2, T + (H - T) / 2, 0);
    s.add(sideTop);

    // left wall: plaster with a window opening (solid boxes so the sun casts the window onto the floor)
    const t = 0.2, x = -w / 2 - t / 2;
    const box = (bw: number, bh: number, bd: number, y: number, z: number) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), m.plaster);
      mesh.position.set(x, y, z);
      mesh.castShadow = mesh.receiveShadow = true;
      s.add(mesh);
    };
    box(t, WINDOW.y0, d, WINDOW.y0 / 2, 0);
    box(t, H - WINDOW.y1, d, WINDOW.y1 + (H - WINDOW.y1) / 2, 0);
    box(t, WINDOW.y1 - WINDOW.y0, WINDOW.z0 + d / 2, (WINDOW.y0 + WINDOW.y1) / 2, (-d / 2 + WINDOW.z0) / 2);
    box(t, WINDOW.y1 - WINDOW.y0, d / 2 - WINDOW.z1, (WINDOW.y0 + WINDOW.y1) / 2, (WINDOW.z1 + d / 2) / 2);
    // slim black window frame with one mullion
    const frame = (fw: number, fh: number, fd: number, y: number, z: number) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(fw, fh, fd), m.blackMetal);
      mesh.position.set(-w / 2 - 0.05, y, z);
      s.add(mesh);
    };
    const wz = (WINDOW.z0 + WINDOW.z1) / 2, wy = (WINDOW.y0 + WINDOW.y1) / 2;
    frame(0.05, 0.04, WINDOW.z1 - WINDOW.z0, WINDOW.y0, wz);
    frame(0.05, 0.04, WINDOW.z1 - WINDOW.z0, WINDOW.y1, wz);
    frame(0.05, WINDOW.y1 - WINDOW.y0, 0.04, wy, WINDOW.z0);
    frame(0.05, WINDOW.y1 - WINDOW.y0, 0.04, wy, WINDOW.z1);
    frame(0.05, WINDOW.y1 - WINDOW.y0, 0.03, wy, wz);
    // sky and garden beyond the window
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(18, 9), new THREE.MeshBasicMaterial({ map: skyTexture(), toneMapped: false }));
    sky.rotation.y = Math.PI / 2;
    sky.position.set(-w / 2 - 5, 1.6, 0);
    s.add(sky);

    // daylight from the window: a broad, soft source as well as the direct sun
    const windowLight = new THREE.RectAreaLight(0xeaf1ff, 2.4, WINDOW.z1 - WINDOW.z0, WINDOW.y1 - WINDOW.y0);
    windowLight.position.set(-w / 2 + 0.02, wy, wz);
    windowLight.lookAt(0, wy, wz);
    s.add(windowLight);

    // recessed downlights washing the tiled back wall
    for (const lx of [-w / 3, 0, w / 3]) {
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.045, 24), m.glow);
      disc.rotation.x = Math.PI / 2;
      disc.position.set(lx, H - 0.002, -d / 2 + 0.35);
      s.add(disc);
      const spot = new THREE.SpotLight(0xffe0bc, 2.6, 4.5, 0.62, 0.8, 2);
      spot.position.set(lx, H - 0.05, -d / 2 + 0.35);
      spot.target.position.set(lx, 0.4, -d / 2 + 0.02);
      s.add(spot, spot.target);
    }

    // shadow-gap skirting where the walls meet the floor
    const gap = new THREE.MeshStandardMaterial({ color: 0x141514, roughness: 1 });
    const strip = (len: number, x: number, z: number, rotY: number) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, 0.012, 0.012), gap);
      mesh.position.set(x, 0.006, z);
      mesh.rotation.y = rotY;
      s.add(mesh);
    };
    strip(w, 0, -d / 2 + 0.006, 0);
    strip(d, w / 2 - 0.006, 0, Math.PI / 2);

    // ceiling
    const ceiling = plane(w, d, m.ceiling);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = H;
    s.add(ceiling);
  }
}
