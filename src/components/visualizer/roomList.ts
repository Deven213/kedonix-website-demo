/** Room names and their own (default) tiles — kept free of three.js so the page can list rooms without loading it */
export type RoomId = "bathroom" | "living" | "kitchen" | "bedroom";

export const ROOM_LIST: { id: RoomId; name: string; wall: string; floor: string }[] = [
  { id: "bathroom", name: "Luxury Bathroom", wall: "adari-glossy", floor: "rossil-marfila-glossy" },
  { id: "living", name: "Modern Living Room", wall: "moris-lust-glossy", floor: "eistolli-neum-glossy" },
  { id: "kitchen", name: "Contemporary Kitchen", wall: "amora-decore", floor: "cemento-white-matt" },
  { id: "bedroom", name: "Premium Bedroom", wall: "alicante-almond-decore", floor: "fame-beige-wood" },
];
