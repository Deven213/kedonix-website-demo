import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";

/**
 * The four interiors. Every measurement is in metres at real scale (a 600 × 1200 mm tile is 0.6 × 1.2),
 * so tiles, furniture and the room read in correct proportion.
 */

import { ROOM_LIST, type RoomId } from "./roomList";
export type { RoomId };

export type RoomSpec = {
  id: RoomId;
  name: string;
  /** width (x) and depth (z) */
  w: number;
  d: number;
  /** default tiles (product slugs) — the "original" room for the before / after comparison */
  wall: string;
  floor: string;
  /** where the wall / floor hotspots sit (world coordinates) */
  hotspots: { wall: [number, number, number]; floor: [number, number, number] };
  build: (m: Materials) => THREE.Group;
};

const meta = (id: RoomId) => ROOM_LIST.find(r => r.id === id)!;

export const ROOM_HEIGHT = 2.8;
export const TILED_HEIGHT = 2.4; // two rows of 1200 mm (four of 600 mm); plaster above

// ---------- materials ----------

function grainTexture(base: string, line: string, w = 512, h = 512, vertical = true) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.fillStyle = base;
  g.fillRect(0, 0, w, h);
  let s = 7;
  const rand = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 140; i++) {
    g.strokeStyle = line;
    g.globalAlpha = 0.05 + rand() * 0.12;
    g.lineWidth = 0.5 + rand() * 2;
    g.beginPath();
    const p = rand() * (vertical ? w : h);
    for (let t = 0; t <= 1.0001; t += 0.05) {
      const wobble = Math.sin(t * 9 + p) * 4;
      if (vertical) g.lineTo(p + wobble, t * h);
      else g.lineTo(t * w, p + wobble);
    }
    g.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function weaveTexture(base: string, w = 256) {
  const c = document.createElement("canvas");
  c.width = c.height = w;
  const g = c.getContext("2d")!;
  g.fillStyle = base;
  g.fillRect(0, 0, w, w);
  for (let i = 0; i < 4000; i++) {
    g.fillStyle = Math.random() < 0.5 ? "rgba(0,0,0,0.05)" : "rgba(255,255,255,0.05)";
    g.fillRect(Math.random() * w, Math.random() * w, 2, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

/** Woven fabric: the weave doubles as a fine relief so cushions and throws catch the light */
function fabric(color: string) {
  const t = weaveTexture(color);
  return new THREE.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 1.4, roughness: 1 });
}

export function createMaterials() {
  const oak = grainTexture("#a17a55", "#5b3e25");
  const walnut = grainTexture("#6b4a33", "#2e1d12");
  return {
    plaster: new THREE.MeshStandardMaterial({ color: 0xf1eee8, roughness: 0.95 }),
    ceiling: new THREE.MeshStandardMaterial({ color: 0xf6f4ef, roughness: 1 }),
    ceramic: new THREE.MeshPhysicalMaterial({ color: 0xf8f8f6, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.06 }),
    ceramicInner: new THREE.MeshPhysicalMaterial({ color: 0xeeeeeb, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.08, side: THREE.DoubleSide }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: 0.07 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xc9a86b, metalness: 1, roughness: 0.25 }),
    blackMetal: new THREE.MeshStandardMaterial({ color: 0x1e201f, metalness: 0.7, roughness: 0.38 }),
    oak: new THREE.MeshStandardMaterial({ map: oak, bumpMap: oak, bumpScale: 0.6, roughness: 0.62 }),
    walnut: new THREE.MeshStandardMaterial({ map: walnut, bumpMap: walnut, bumpScale: 0.6, roughness: 0.55 }),
    stone: new THREE.MeshPhysicalMaterial({ color: 0xe9e5dd, roughness: 0.28, clearcoat: 0.5 }),
    forest: new THREE.MeshStandardMaterial({ color: 0x2b3f37, roughness: 0.7 }), // KEDONIX deep forest
    linen: fabric("#cfc6b6"),
    linenWhite: fabric("#f2efe9"),
    sage: fabric("#8f9a84"),
    goldFabric: new THREE.MeshStandardMaterial({ map: weaveTexture("#c9a86b"), roughness: 0.9 }),
    rug: new THREE.MeshStandardMaterial({ map: weaveTexture("#d9d0c2", 512), roughness: 1 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0xeef6f4, roughness: 0.02, transmission: 1, thickness: 0.01, ior: 1.5, transparent: true }),
    mirror: new THREE.MeshStandardMaterial({ color: 0xdfe5e3, metalness: 1, roughness: 0.02 }),
    leaf: new THREE.MeshStandardMaterial({ color: 0x3d6a3b, roughness: 0.55, side: THREE.DoubleSide }),
    leafLight: new THREE.MeshStandardMaterial({ color: 0x5a8a4e, roughness: 0.55, side: THREE.DoubleSide }),
    terracotta: new THREE.MeshStandardMaterial({ color: 0xb8754f, roughness: 0.92 }),
    potWhite: new THREE.MeshStandardMaterial({ color: 0xe7e3dc, roughness: 0.6 }),
    glow: new THREE.MeshStandardMaterial({ color: 0xfff1d6, emissive: 0xffd9a0, emissiveIntensity: 1.4 }),
    shade: new THREE.MeshStandardMaterial({ color: 0xf3ead9, emissive: 0xffe2b8, emissiveIntensity: 0.55, roughness: 1, side: THREE.DoubleSide }),
    blackGlass: new THREE.MeshPhysicalMaterial({ color: 0x111312, roughness: 0.05, clearcoat: 1 }),
    towel: new THREE.MeshStandardMaterial({ map: weaveTexture("#e9e2d6"), roughness: 1 }),
  };
}
export type Materials = ReturnType<typeof createMaterials>;

// ---------- helpers ----------

function rbox(w: number, h: number, d: number, r: number, mat: THREE.Material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2, h / 2, d / 2) - 0.0001), mat);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  return m;
}
function cyl(rt: number, rb: number, h: number, mat: THREE.Material, x = 0, y = 0, z = 0, seg = 32) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  return m;
}
function lathe(points: [number, number][], mat: THREE.Material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.LatheGeometry(points.map(([r, h]) => new THREE.Vector2(r, h)), 48), mat);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  return m;
}
function tube(points: [number, number, number][], r: number, mat: THREE.Material) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, r, 12, false), mat);
  m.castShadow = true;
  return m;
}
function roundedRectShape(w: number, d: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -d / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + d - r);
  s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
  s.lineTo(x + r, y + d);
  s.quadraticCurveTo(x, y + d, x, y + d - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** A potted plant: tapered pot and arching leaves */
function plant(m: Materials, x: number, z: number, scale = 1, potMat: THREE.Material = m.terracotta) {
  const g = new THREE.Group();
  g.add(lathe([[0, 0], [0.16, 0], [0.2, 0.36], [0.21, 0.4], [0, 0.4]], potMat));
  const leafGeo = new THREE.SphereGeometry(1, 16, 12);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + (i % 3) * 0.3;
    const len = 0.45 + ((i * 37) % 10) / 30;
    const leaf = new THREE.Mesh(leafGeo, i % 2 ? m.leaf : m.leafLight);
    leaf.scale.set(0.07, 0.012, len / 2);
    leaf.position.set(Math.cos(a) * len * 0.42, 0.42 + len * 0.55, Math.sin(a) * len * 0.42);
    leaf.lookAt(Math.cos(a) * len * 2, 0.42 + len * 1.4, Math.sin(a) * len * 2);
    leaf.castShadow = true;
    g.add(leaf);
  }
  g.scale.setScalar(scale);
  g.position.set(x, 0, z);
  return g;
}

function pointLight(color: number, intensity: number, distance: number, x: number, y: number, z: number) {
  const l = new THREE.PointLight(color, intensity, distance, 2);
  l.position.set(x, y, z);
  return l;
}

// ---------- rooms ----------

export const ROOMS: RoomSpec[] = [
  {
    id: "bathroom",
    name: meta("bathroom").name,
    w: 4.4,
    d: 4.6,
    wall: meta("bathroom").wall,
    floor: meta("bathroom").floor,
    hotspots: { wall: [0.35, 1.95, -2.29], floor: [-1.25, 0, -0.75] },
    build(m) {
      const g = new THREE.Group();
      const back = -2.3;
      // floating vanity with stone top and vessel basin
      const vx = -1.0;
      g.add(rbox(1.3, 0.42, 0.5, 0.02, m.walnut, vx, 0.62, back + 0.25));
      g.add(rbox(1.34, 0.04, 0.52, 0.01, m.stone, vx, 0.85, back + 0.26));
      g.add(lathe([[0, 0], [0.11, 0.004], [0.19, 0.05], [0.2, 0.13], [0.19, 0.135], [0.18, 0.06], [0.1, 0.015], [0, 0.012]], m.ceramic, vx, 0.87, back + 0.28));
      // wall-mounted spout
      g.add(tube([[vx, 1.05, back], [vx, 1.05, back + 0.12], [vx, 1.02, back + 0.17]], 0.012, m.chrome));
      g.add(cyl(0.018, 0.018, 0.05, m.chrome, vx + 0.16, 1.05, back + 0.02));
      // round mirror with a slim black frame and backlight
      // a real mirror: reflects the room
      const mirror = new Reflector(new THREE.CircleGeometry(0.38, 64), { textureWidth: 512, textureHeight: 512, color: 0xc8cdcb });
      mirror.position.set(vx, 1.62, back + 0.02);
      g.add(mirror);
      const frame = new THREE.Mesh(new THREE.TorusGeometry(0.385, 0.01, 12, 96), m.blackMetal);
      frame.position.set(vx, 1.62, back + 0.025);
      g.add(frame);
      const halo = new THREE.Mesh(new THREE.RingGeometry(0.39, 0.43, 96), m.glow);
      halo.position.set(vx, 1.62, back + 0.006);
      g.add(halo);
      // wall lights either side of the mirror
      for (const dx of [-0.58, 0.58]) {
        g.add(cyl(0.035, 0.035, 0.24, m.glow, vx + dx, 1.62, back + 0.06));
        g.add(cyl(0.04, 0.04, 0.02, m.brass, vx + dx, 1.5, back + 0.06));
        g.add(pointLight(0xffd8a8, 1.4, 3, vx + dx, 1.62, back + 0.25));
      }
      // freestanding bath
      const tub = new THREE.Group();
      const shell = roundedRectShape(1.7, 0.78, 0.36);
      shell.holes.push(roundedRectShape(1.56, 0.64, 0.3) as unknown as THREE.Path);
      const walls = new THREE.Mesh(new THREE.ExtrudeGeometry(shell, { depth: 0.56, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.015, bevelSegments: 4, curveSegments: 24 }), m.ceramic);
      walls.rotation.x = -Math.PI / 2;
      walls.castShadow = walls.receiveShadow = true;
      tub.add(walls);
      const bottom = new THREE.Mesh(new THREE.ShapeGeometry(roundedRectShape(1.56, 0.64, 0.3), 24), m.ceramicInner);
      bottom.rotation.x = -Math.PI / 2;
      bottom.position.y = 0.12;
      tub.add(bottom);
      const base = rbox(1.62, 0.1, 0.7, 0.04, m.ceramic, 0, 0.05, 0);
      tub.add(base);
      tub.position.set(0.55, 0, -0.85);
      g.add(tub);
      // floor-standing bath filler
      g.add(cyl(0.018, 0.018, 0.95, m.chrome, 0.55 - 1.0, 0.475, -0.85));
      g.add(tube([[-0.45, 0.95, -0.85], [-0.45, 1.0, -0.85], [-0.38, 1.0, -0.85], [-0.32, 0.92, -0.85]], 0.014, m.chrome));
      g.add(cyl(0.06, 0.06, 0.012, m.chrome, -0.45, 0.006, -0.85));
      // towel folded over the bath rim
      g.add(rbox(0.32, 0.03, 0.5, 0.012, m.towel, 1.1, 0.6, -0.85));
      // walk-in shower: glass screen with black frame, rain head
      const sx = 1.15;
      const screen = new THREE.Mesh(new THREE.BoxGeometry(0.008, 2.0, 1.15), m.glass);
      screen.position.set(sx, 1.0, back + 0.575);
      g.add(screen);
      g.add(rbox(0.02, 2.0, 0.02, 0.004, m.blackMetal, sx, 1.0, back + 1.15));
      g.add(rbox(0.02, 0.02, 1.15, 0.004, m.blackMetal, sx, 2.0, back + 0.575));
      g.add(cyl(0.012, 0.012, 0.55, m.blackMetal, 1.75, 2.53, back + 0.5));
      g.add(cyl(0.13, 0.13, 0.012, m.blackMetal, 1.75, 2.25, back + 0.5));
      // plant by the window
      g.add(plant(m, -1.8, 0.4, 1.25, m.potWhite));
      return g;
    },
  },
  {
    id: "living",
    name: meta("living").name,
    w: 5.2,
    d: 5.0,
    wall: meta("living").wall,
    floor: meta("living").floor,
    hotspots: { wall: [-1.4, 1.9, -2.49], floor: [-1.3, 0, -1.25] },
    build(m) {
      const g = new THREE.Group();
      const back = -2.5;
      // three-seat sofa against the feature wall
      const sz = back + 0.55;
      g.add(rbox(2.5, 0.36, 0.95, 0.05, m.linen, 0, 0.26, sz));
      for (const x of [-0.6, 0.6]) g.add(rbox(1.18, 0.16, 0.8, 0.07, m.linen, x, 0.52, sz + 0.06));
      g.add(rbox(2.36, 0.5, 0.24, 0.1, m.linen, 0, 0.72, back + 0.2));
      for (const x of [-1.2, 1.2]) g.add(rbox(0.2, 0.6, 0.95, 0.08, m.linen, x, 0.42, sz));
      for (const x of [-1.1, 1.1]) for (const z of [sz - 0.38, sz + 0.38]) g.add(cyl(0.018, 0.012, 0.08, m.blackMetal, x, 0.04, z));
      // cushions
      g.add(rbox(0.46, 0.4, 0.14, 0.07, m.forest, -0.75, 0.78, back + 0.4).rotateZ(0.08));
      g.add(rbox(0.42, 0.38, 0.14, 0.07, m.goldFabric, 0.8, 0.77, back + 0.4).rotateZ(-0.06));
      // rug and round coffee table
      const rug = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.012, 1.9), m.rug);
      rug.position.set(0, 0.006, -0.85);
      rug.receiveShadow = true;
      g.add(rug);
      g.add(cyl(0.52, 0.52, 0.04, m.stone, -0.1, 0.42, -0.75, 64));
      g.add(cyl(0.18, 0.24, 0.4, m.blackMetal, -0.1, 0.2, -0.75));
      g.add(cyl(0.09, 0.07, 0.12, m.potWhite, 0.05, 0.5, -0.8));
      // side armchair
      const chair = new THREE.Group();
      chair.add(rbox(0.85, 0.34, 0.8, 0.06, m.sage, 0, 0.3, 0));
      chair.add(rbox(0.8, 0.45, 0.2, 0.08, m.sage, 0, 0.62, -0.32));
      for (const x of [-0.38, 0.38]) chair.add(rbox(0.12, 0.42, 0.8, 0.05, m.sage, x, 0.45, 0));
      chair.position.set(1.75, 0, -0.55);
      chair.rotation.y = -Math.PI / 2.6;
      g.add(chair);
      // arc floor lamp
      g.add(cyl(0.16, 0.16, 0.03, m.blackMetal, -2.0, 0.015, back + 0.6));
      g.add(tube([[-2.0, 0, back + 0.6], [-2.0, 1.4, back + 0.6], [-1.7, 1.95, back + 0.75], [-1.3, 1.85, back + 0.9]], 0.012, m.blackMetal));
      g.add(lathe([[0.02, 0.18], [0.2, 0], [0.19, -0.004], [0.015, 0.17]], m.shade, -1.3, 1.66, back + 0.9));
      g.add(pointLight(0xffd6a0, 2.5, 4, -1.3, 1.6, back + 0.9));
      g.add(plant(m, 2.1, back + 0.5, 1.5));
      return g;
    },
  },
  {
    id: "kitchen",
    name: meta("kitchen").name,
    w: 5.0,
    d: 4.8,
    wall: meta("kitchen").wall,
    floor: meta("kitchen").floor,
    hotspots: { wall: [1.5, 1.35, -2.39], floor: [-1.75, 0, -1.4] },
    build(m) {
      const g = new THREE.Group();
      const back = -2.4;
      // run of base units in deep forest, stone worktop
      g.add(rbox(4.0, 0.86, 0.6, 0.01, m.forest, 0, 0.43, back + 0.3));
      for (let i = 0; i < 6; i++) g.add(rbox(0.012, 0.6, 0.012, 0.004, m.brass, -1.6 + i * 0.66, 0.5, back + 0.61));
      g.add(rbox(4.04, 0.04, 0.64, 0.01, m.stone, 0, 0.88, back + 0.32));
      // sink and tap
      g.add(rbox(0.6, 0.012, 0.42, 0.01, m.blackGlass, -0.8, 0.901, back + 0.32));
      g.add(tube([[-0.8, 0.9, back + 0.08], [-0.8, 1.25, back + 0.08], [-0.8, 1.3, back + 0.2], [-0.8, 1.18, back + 0.3]], 0.012, m.brass));
      // induction hob
      g.add(rbox(0.6, 0.006, 0.5, 0.01, m.blackGlass, 0.9, 0.903, back + 0.32));
      // open oak shelf with bowls and jars
      g.add(rbox(1.6, 0.04, 0.26, 0.005, m.oak, 0.6, 1.62, back + 0.13));
      g.add(lathe([[0, 0], [0.08, 0.005], [0.12, 0.06], [0.115, 0.065], [0.07, 0.01], [0, 0.008]], m.ceramic, 0.1, 1.64, back + 0.13));
      g.add(cyl(0.05, 0.05, 0.18, m.glass, 0.5, 1.73, back + 0.13));
      g.add(cyl(0.05, 0.05, 0.14, m.potWhite, 0.65, 1.71, back + 0.13));
      g.add(cyl(0.08, 0.06, 0.12, m.terracotta, 1.1, 1.7, back + 0.13));
      // island in oak with stone top and three stools
      g.add(rbox(2.2, 0.88, 0.95, 0.01, m.oak, 0, 0.44, -0.55));
      g.add(rbox(2.3, 0.04, 1.05, 0.01, m.stone, 0, 0.9, -0.55));
      for (const x of [-0.7, 0, 0.7]) {
        g.add(cyl(0.2, 0.2, 0.05, m.linen, x, 0.66, 0.12));
        for (const a of [0, 1, 2, 3]) {
          const leg = cyl(0.012, 0.012, 0.66, m.blackMetal, x + Math.cos(a * Math.PI / 2 + 0.78) * 0.15, 0.33, 0.12 + Math.sin(a * Math.PI / 2 + 0.78) * 0.15);
          g.add(leg);
        }
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.008, 8, 32), m.blackMetal);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(x, 0.25, 0.12);
        g.add(ring);
      }
      // pendant lights over the island
      for (const x of [-0.65, 0, 0.65]) {
        g.add(cyl(0.004, 0.004, 1.0, m.blackMetal, x, 2.3, -0.55));
        g.add(lathe([[0.01, 0.16], [0.17, 0.0], [0.165, -0.004], [0.008, 0.155]], m.blackMetal, x, 1.65, -0.55));
        g.add(cyl(0.05, 0.05, 0.02, m.glow, x, 1.66, -0.55));
        g.add(pointLight(0xffd6a0, 1.6, 2.6, x, 1.55, -0.55));
      }
      g.add(lathe([[0, 0], [0.16, 0.01], [0.2, 0.08], [0.19, 0.085], [0.14, 0.02], [0, 0.015]], m.walnut, 0.4, 0.92, -0.5));
      g.add(plant(m, -2.15, 0.6, 1.1, m.potWhite));
      return g;
    },
  },
  {
    id: "bedroom",
    name: meta("bedroom").name,
    w: 5.0,
    d: 5.0,
    wall: meta("bedroom").wall,
    floor: meta("bedroom").floor,
    hotspots: { wall: [1.6, 1.85, -2.49], floor: [-1.85, 0, -0.9] },
    build(m) {
      const g = new THREE.Group();
      const back = -2.5;
      // upholstered bed, mattress, duvet, pillows and a gold throw
      g.add(rbox(2.0, 1.15, 0.14, 0.05, m.linen, 0, 0.62, back + 0.08));
      g.add(rbox(1.9, 0.3, 2.1, 0.04, m.linen, 0, 0.18, back + 1.17));
      g.add(rbox(1.8, 0.22, 2.0, 0.06, m.linenWhite, 0, 0.43, back + 1.17));
      g.add(rbox(1.86, 0.08, 1.45, 0.04, m.sage, 0, 0.56, back + 1.47));
      g.add(rbox(1.9, 0.03, 0.42, 0.015, m.goldFabric, 0, 0.6, back + 1.85));
      for (const x of [-0.45, 0.45]) g.add(rbox(0.66, 0.15, 0.42, 0.07, m.linenWhite, x, 0.62, back + 0.42).rotateX(-0.25));
      // nightstands with lamps
      for (const x of [-1.35, 1.35]) {
        g.add(rbox(0.5, 0.5, 0.42, 0.02, m.walnut, x, 0.25, back + 0.25));
        g.add(cyl(0.06, 0.08, 0.28, m.potWhite, x, 0.64, back + 0.25));
        g.add(lathe([[0.1, 0.22], [0.17, 0], [0.165, -0.004], [0.095, 0.215]], m.shade, x, 0.78, back + 0.25));
        g.add(pointLight(0xffd6a0, 1.6, 3, x, 0.9, back + 0.35));
      }
      const rug = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.012, 1.6), m.rug);
      rug.position.set(0, 0.006, back + 2.2);
      rug.receiveShadow = true;
      g.add(rug);
      // bench at the foot of the bed
      g.add(rbox(1.4, 0.12, 0.4, 0.04, m.forest, 0, 0.44, back + 2.55));
      for (const x of [-0.6, 0.6]) g.add(rbox(0.04, 0.38, 0.34, 0.01, m.brass, x, 0.19, back + 2.55));
      g.add(plant(m, 2.1, back + 0.4, 1.4));
      return g;
    },
  },
];

export const roomById = (id: RoomId) => ROOMS.find(r => r.id === id)!;
