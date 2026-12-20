// Generated from the supplier catalogue PDF "30x30 Ceramic Floor Tiles.pdf" (163 pages, 300×300 mm).
// Its index lists 14 ranges (Cotto, Moroccan, Swimming Pool, InterStone, Subway, Athangudi, Cool Roof, Rock, Jewel, Regalia,
// Digital Rustic, Prime Terrazzo, Inlay, Plain & Antiskid). Following the site's rule of at most 10 listed designs per
// collection, each range keeps the designs below: all of them when the range has 10 or fewer, otherwise 10 chosen to span the
// colour range. `page` is the catalogue's printed page number. Names and codes are exactly as printed.
// Images: /public/catalogue/<slug>/{face,faces}.webp (the tile and its 2×2 layout, from the PDF's embedded images) and one shared
// catalogue photo per page in /public/catalogue/300x300/<series>/. `inScene` = that photo shows this design on its own.
// family/hex are the dominant colour measured from the tile image (neutral grounds yield to a strong pattern colour).
import type { CatalogueEntry } from "./catalogue";

export type Entry300 = CatalogueEntry & {
  /** the catalogue page photo (shared by the designs on that page) */
  scene?: string;
  /** true when that photo shows this design alone; false when the page shows several designs */
  inScene?: boolean;
  /** shown under the specs when the catalogue leaves something to confirm */
  note?: string;
};

export const COTTO_300: Entry300[] = [
  { slug: "cotto-terracotta", name: "Cotto Terracotta", faces: 1, family: "bronze", hex: "#c97347", page: 6, scene: "/catalogue/300x300/cotto/p5.webp", inScene: false },
  { slug: "cotto-beige", name: "Cotto Beige", faces: 1, family: "beige", hex: "#ede1cc", page: 6, scene: "/catalogue/300x300/cotto/p5.webp", inScene: false },
  { slug: "cotto-ocean-green", name: "Cotto Ocean Green", faces: 1, family: "sage", hex: "#586a55", page: 7, scene: "/catalogue/300x300/cotto/p6.webp", inScene: false },
  { slug: "cotto-blue", name: "Cotto Blue", faces: 1, family: "blue", hex: "#576c83", page: 7, scene: "/catalogue/300x300/cotto/p6.webp", inScene: false },
  { slug: "cotto-steel-grey", name: "Cotto Steel Grey", faces: 1, family: "grey", hex: "#cacaca", page: 8, scene: "/catalogue/300x300/cotto/p7.webp", inScene: false },
  { slug: "cotto-charcoal", name: "Cotto Charcoal", faces: 1, family: "charcoal", hex: "#434444", page: 8, scene: "/catalogue/300x300/cotto/p7.webp", inScene: false },
  { slug: "cotto-bianco", name: "Cotto Bianco", faces: 1, family: "white", hex: "#f3f3f3", page: 9, scene: "/catalogue/300x300/cotto/p8.webp", inScene: false },
  { slug: "cotto-m-yellow", name: "Cotto M Yellow", faces: 1, family: "bronze", hex: "#dda259", page: 10, scene: "/catalogue/300x300/cotto/p9.webp", inScene: false },
  { slug: "cotto-mocha", name: "Cotto Mocha", faces: 1, family: "mauve", hex: "#9b8376", page: 10, scene: "/catalogue/300x300/cotto/p9.webp", inScene: false },
  { slug: "cotto-holiday", name: "Cotto Holiday", faces: 1, family: "brown", hex: "#b45839", page: 10, scene: "/catalogue/300x300/cotto/p9.webp", inScene: false },
];

export const MOROCCAN_300: Entry300[] = [
  { slug: "moroccan-m-10001", name: "Moroccan M-10001", faces: 1, family: "white", hex: "#e9e7d9", page: 12, scene: "/catalogue/300x300/moroccan/p11.webp", inScene: false },
  { slug: "moroccan-m-10002", name: "Moroccan M-10002", faces: 1, family: "brown", hex: "#b88967", page: 12, scene: "/catalogue/300x300/moroccan/p11.webp", inScene: false },
  { slug: "moroccan-m-10003", name: "Moroccan M-10003", faces: 1, family: "beige", hex: "#e3cbb6", page: 13, scene: "/catalogue/300x300/moroccan/p12.webp", inScene: false },
  { slug: "moroccan-m-10019", name: "Moroccan M-10019", faces: 1, family: "white", hex: "#fcfdfd", page: 17, scene: "/catalogue/300x300/moroccan/p16.webp", inScene: true },
  { slug: "moroccan-m-10021", name: "Moroccan M-10021", faces: 1, family: "blue", hex: "#8698b7", page: 18, scene: "/catalogue/300x300/moroccan/p17.webp", inScene: false },
  { slug: "moroccan-m-10111", name: "Moroccan M-10111", faces: 1, family: "charcoal", hex: "#2b2c28", page: 21, scene: "/catalogue/300x300/moroccan/p20.webp", inScene: false },
  { slug: "moroccan-m-10167", name: "Moroccan M-10167", faces: 4, family: "grey", hex: "#989592", page: 33, scene: "/catalogue/300x300/moroccan/p32.webp", inScene: true },
  { slug: "moroccan-m-10203", name: "Moroccan M-10203", faces: 1, family: "bronze", hex: "#d48b64", page: 49, scene: "/catalogue/300x300/moroccan/p48.webp", inScene: true },
  { slug: "moroccan-m-10221", name: "Moroccan M-10221", faces: 1, family: "grey", hex: "#93979d", page: 50, scene: "/catalogue/300x300/moroccan/p49.webp", inScene: true },
  { slug: "moroccan-m-10301", name: "Moroccan M-10301", faces: 1, family: "bronze", hex: "#e9ba88", page: 52, scene: "/catalogue/300x300/moroccan/p51.webp", inScene: true },
];

export const SWIMMING_POOL_300: Entry300[] = [
  { slug: "swimming-pool-dolphin", name: "Swimming Pool Dolphin", faces: 1, family: "white", hex: "#f4f9fd", page: 61, note: "Shown in the catalogue as a laid mural panel, not a single tile — please confirm the panel layout when you enquire." },
  { slug: "swimming-pool-sp-1", name: "Swimming Pool SP-1", faces: 1, family: "blue", hex: "#758bc6", page: 62, scene: "/catalogue/300x300/swimming-pool/p61.webp", inScene: false },
  { slug: "swimming-pool-sp-12", name: "Swimming Pool SP-12", faces: 1, family: "blue", hex: "#5a6695", page: 62, scene: "/catalogue/300x300/swimming-pool/p61.webp", inScene: false },
  { slug: "swimming-pool-sp-21", name: "Swimming Pool SP-21", faces: 1, family: "teal", hex: "#7bb5d9", page: 63, scene: "/catalogue/300x300/swimming-pool/p62.webp", inScene: false },
  { slug: "swimming-pool-sp-22", name: "Swimming Pool SP-22", faces: 1, family: "teal", hex: "#a6c6e9", page: 63, scene: "/catalogue/300x300/swimming-pool/p62.webp", inScene: false },
  { slug: "swimming-pool-sp-29", name: "Swimming Pool SP-29", faces: 1, family: "white", hex: "#f9f9f9", page: 66, finish: "Luster Effect", scene: "/catalogue/300x300/swimming-pool/p65.webp", inScene: false },
  { slug: "swimming-pool-sp-30", name: "Swimming Pool SP-30", faces: 1, family: "charcoal", hex: "#171817", page: 66, finish: "Luster Effect", scene: "/catalogue/300x300/swimming-pool/p65.webp", inScene: false },
  { slug: "swimming-pool-sp-41-slate-stone", name: "Swimming Pool SP-41 Slate Stone", faces: 1, family: "beige", hex: "#c7aa86", page: 69, finish: "Carving Effect", scene: "/catalogue/300x300/swimming-pool/p68.webp", inScene: false },
  { slug: "swimming-pool-sp-51-bali-stone", name: "Swimming Pool SP-51 Bali Stone", faces: 1, family: "grey", hex: "#6b7874", page: 69, finish: "Carving Effect", scene: "/catalogue/300x300/swimming-pool/p68.webp", inScene: false },
  { slug: "swimming-pool-sp-53-sukabumi-green", name: "Swimming Pool SP-53 Sukabumi Green", faces: 1, family: "grey", hex: "#bbd6d6", page: 70, scene: "/catalogue/300x300/swimming-pool/p69.webp", inScene: false },
];

export const INTERSTONE_300: Entry300[] = [
  { slug: "interstone-african-slate", name: "African Slate", faces: 4, family: "grey", hex: "#87878a", page: 72, scene: "/catalogue/300x300/interstone/p72.webp", inScene: true },
  { slug: "interstone-cotto-indiana", name: "Cotto Indiana", faces: 4, family: "bronze", hex: "#c98a67", page: 74, scene: "/catalogue/300x300/interstone/p74.webp", inScene: true },
  { slug: "interstone-marmo-valencia", name: "Marmo Valencia", faces: 4, family: "grey", hex: "#9b9794", page: 76, scene: "/catalogue/300x300/interstone/p76.webp", inScene: true },
  { slug: "interstone-piedra-viva", name: "Piedra Viva", faces: 4, family: "beige", hex: "#c7a88b", page: 78, scene: "/catalogue/300x300/interstone/p78.webp", inScene: true },
  { slug: "interstone-roman-earth", name: "Roman Earth", faces: 4, family: "beige", hex: "#ccbaa4", page: 80, scene: "/catalogue/300x300/interstone/p80.webp", inScene: true },
  { slug: "interstone-spanish-moca", name: "Spanish Moca", faces: 4, family: "grey", hex: "#b9a899", page: 82, scene: "/catalogue/300x300/interstone/p82.webp", inScene: true },
];

export const SUBWAY_300: Entry300[] = [
  { slug: "subway-skt-1", name: "Subway SKT-1", faces: 1, family: "white", hex: "#e6ddd5", page: 85, scene: "/catalogue/300x300/subway/p84.webp", inScene: false },
  { slug: "subway-skt-2", name: "Subway SKT-2", faces: 1, family: "brown", hex: "#aa6339", page: 85, scene: "/catalogue/300x300/subway/p84.webp", inScene: false },
  { slug: "subway-skt-3", name: "Subway SKT-3", faces: 1, family: "beige", hex: "#cba48b", page: 86, scene: "/catalogue/300x300/subway/p85.webp", inScene: false },
  { slug: "subway-skt-4", name: "Subway SKT-4", faces: 1, family: "grey", hex: "#8c9b94", page: 86, scene: "/catalogue/300x300/subway/p85.webp", inScene: false },
  { slug: "subway-skt-6", name: "Subway SKT-6", faces: 1, family: "grey", hex: "#9b9797", page: 87, scene: "/catalogue/300x300/subway/p86.webp", inScene: false },
  { slug: "subway-skt-7", name: "Subway SKT-7", faces: 1, family: "blue", hex: "#6579ab", page: 87, scene: "/catalogue/300x300/subway/p86.webp", inScene: false },
  { slug: "subway-skt-27", name: "Subway SKT-27", faces: 1, family: "bronze", hex: "#e6b485", page: 88, scene: "/catalogue/300x300/subway/p87.webp", inScene: false },
  { slug: "subway-skt-29", name: "Subway SKT-29", faces: 1, family: "sage", hex: "#839379", page: 89, scene: "/catalogue/300x300/subway/p88.webp", inScene: false },
  { slug: "subway-skt-77", name: "Subway SKT-77", faces: 1, family: "teal", hex: "#6c9295", page: 91, scene: "/catalogue/300x300/subway/p90.webp", inScene: false },
  { slug: "subway-skt-79", name: "Subway SKT-79", faces: 1, family: "charcoal", hex: "#5c6b63", page: 92, scene: "/catalogue/300x300/subway/p91.webp", inScene: false },
];

export const ATHANGUDI_300: Entry300[] = [
  { slug: "petal-red", name: "Petal Red", faces: 1, family: "brown", hex: "#c4472a", page: 100, scene: "/catalogue/300x300/athangudi/p99.webp", inScene: false },
  { slug: "petal-yellow", name: "Petal Yellow", faces: 1, family: "bronze", hex: "#db8a45", page: 100, scene: "/catalogue/300x300/athangudi/p99.webp", inScene: false },
  { slug: "petal-blue", name: "Petal Blue", faces: 1, family: "blue", hex: "#697aa4", page: 101, scene: "/catalogue/300x300/athangudi/p100.webp", inScene: false },
  { slug: "petal-grey", name: "Petal Grey", faces: 1, family: "charcoal", hex: "#6b6764", page: 101, scene: "/catalogue/300x300/athangudi/p100.webp", inScene: false },
  { slug: "royal-octagon", name: "Royal Octagon", faces: 1, family: "brown", hex: "#ac422a", page: 102, scene: "/catalogue/300x300/athangudi/p101.webp", inScene: false },
  { slug: "unity-flora", name: "Unity Flora", faces: 1, family: "brown", hex: "#833326", page: 102, scene: "/catalogue/300x300/athangudi/p101.webp", inScene: false },
  { slug: "blossom-grey", name: "Blossom Grey", faces: 1, family: "charcoal", hex: "#666666", page: 104, scene: "/catalogue/300x300/athangudi/p103.webp", inScene: false },
  { slug: "palace-ocean", name: "Palace Ocean", faces: 1, family: "blue", hex: "#37647c", page: 105, scene: "/catalogue/300x300/athangudi/p104.webp", inScene: false },
  { slug: "heritage-verde", name: "Heritage Verde", faces: 1, family: "teal", hex: "#4a746a", page: 107, scene: "/catalogue/300x300/athangudi/p106.webp", inScene: false },
  { slug: "imperial-courtyard", name: "Imperial Courtyard", faces: 1, family: "bronze", hex: "#e9a02d", page: 110, scene: "/catalogue/300x300/athangudi/p109.webp", inScene: true },
];

export const COOL_ROOF_300: Entry300[] = [
  { slug: "cool-roof-cr-11-alaska-white", name: "Cool Roof CR-11 Alaska White", faces: 1, family: "white", hex: "#f7f7f7", page: 114, scene: "/catalogue/300x300/cool-roof/p113.webp", inScene: false },
  { slug: "cool-roof-cr-12-sparkle-white", name: "Cool Roof CR-12 Sparkle White", faces: 1, family: "white", hex: "#f7f7f7", page: 114, finish: "Drops Effect", scene: "/catalogue/300x300/cool-roof/p113.webp", inScene: false },
  { slug: "cool-roof-cr-13-cubic-white", name: "Cool Roof CR-13 Cubic White", faces: 1, family: "white", hex: "#f5f6f6", page: 115, scene: "/catalogue/300x300/cool-roof/p114.webp", inScene: false },
  { slug: "cool-roof-cr-14-cubic-blue", name: "Cool Roof CR-14 Cubic Blue", faces: 1, family: "white", hex: "#f7f8f9", page: 115, scene: "/catalogue/300x300/cool-roof/p114.webp", inScene: false },
  { slug: "cool-roof-cr-15-cubic-multi", name: "Cool Roof CR-15 Cubic Multi", faces: 1, family: "white", hex: "#fcfdfb", page: 115, scene: "/catalogue/300x300/cool-roof/p114.webp", inScene: false },
];

export const ROCK_300: Entry300[] = [
  { slug: "rock-r-1-white", name: "Rock R-1 White", faces: 1, family: "white", hex: "#ece8e5", page: 117, scene: "/catalogue/300x300/rock/p116.webp", inScene: false },
  { slug: "rock-r-3-dark-grey", name: "Rock R-3 Dark Grey", faces: 1, family: "grey", hex: "#95999c", page: 117, scene: "/catalogue/300x300/rock/p116.webp", inScene: false },
  { slug: "rock-r-4-black", name: "Rock R-4 Black", faces: 1, family: "charcoal", hex: "#454a48", page: 117, scene: "/catalogue/300x300/rock/p116.webp", inScene: false },
  { slug: "rock-r-5-beige", name: "Rock R-5 Beige", faces: 1, family: "beige", hex: "#e2d4ba", page: 118, scene: "/catalogue/300x300/rock/p117.webp", inScene: false },
  { slug: "rock-r-6-coffee", name: "Rock R-6 Coffee", faces: 1, family: "brown", hex: "#766457", page: 118, scene: "/catalogue/300x300/rock/p117.webp", inScene: false },
  { slug: "rock-r-2-light-grey", name: "Rock R-2 Light Grey", faces: 1, family: "grey", hex: "#bbbbbb", page: 118, scene: "/catalogue/300x300/rock/p117.webp", inScene: false },
  { slug: "rock-r-7-verde", name: "Rock R-7 Verde", faces: 1, family: "sage", hex: "#666c64", page: 119, scene: "/catalogue/300x300/rock/p118.webp", inScene: false },
  { slug: "rock-r-8-blue", name: "Rock R-8 Blue", faces: 1, family: "blue", hex: "#546c89", page: 119, scene: "/catalogue/300x300/rock/p118.webp", inScene: false },
  { slug: "rock-r-9-magenta", name: "Rock R-9 Magenta", faces: 1, family: "mauve", hex: "#d5aaa7", page: 119, scene: "/catalogue/300x300/rock/p118.webp", inScene: false },
];

export const JEWEL_300: Entry300[] = [
  { slug: "jewel-j-1-bianco", name: "Jewel J-1 Bianco", faces: 1, family: "white", hex: "#f3f3f3", page: 121, scene: "/catalogue/300x300/jewel/p120.webp", inScene: false },
  { slug: "jewel-j-7-azul", name: "Jewel J-7 Azul", faces: 1, family: "blue", hex: "#7888a7", page: 121, scene: "/catalogue/300x300/jewel/p120.webp", inScene: false },
  { slug: "jewel-j-2-blend", name: "Jewel J-2 Blend", faces: 1, family: "beige", hex: "#d5c5aa", page: 122, scene: "/catalogue/300x300/jewel/p121.webp", inScene: false },
  { slug: "jewel-j-9-choco", name: "Jewel J-9 Choco", faces: 1, family: "charcoal", hex: "#6c5953", page: 122, scene: "/catalogue/300x300/jewel/p121.webp", inScene: false },
  { slug: "jewel-j-5-amber", name: "Jewel J-5 Amber", faces: 1, family: "beige", hex: "#ebc595", page: 123, scene: "/catalogue/300x300/jewel/p122.webp", inScene: false },
  { slug: "jewel-j-12-grigio", name: "Jewel J-12 Grigio", faces: 1, family: "grey", hex: "#c4c9ca", page: 124, scene: "/catalogue/300x300/jewel/p123.webp", inScene: false },
  { slug: "jewel-j-11-black-berry", name: "Jewel J-11 Black Berry", faces: 1, family: "charcoal", hex: "#44484a", page: 124, scene: "/catalogue/300x300/jewel/p123.webp", inScene: false },
  { slug: "jewel-j-8-cotto", name: "Jewel J-8 Cotto", faces: 1, family: "brown", hex: "#664937", page: 125, scene: "/catalogue/300x300/jewel/p124.webp", inScene: false },
  { slug: "jewel-j-15-leaf", name: "Jewel J-15 Leaf", faces: 1, family: "sage", hex: "#83a57c", page: 126, scene: "/catalogue/300x300/jewel/p125.webp", inScene: false },
  { slug: "jewel-j-16-aqua", name: "Jewel J-16 Aqua", faces: 1, family: "teal", hex: "#3a838a", page: 127, scene: "/catalogue/300x300/jewel/p126.webp", inScene: false },
];

export const REGALIA_300: Entry300[] = [
  { slug: "regalia-terra-dg-341", name: "Regalia Terra DG-341", faces: 1, family: "bronze", hex: "#ba7548", page: 129, scene: "/catalogue/300x300/regalia/p128.webp", inScene: false },
  { slug: "regalia-cream-dg-342", name: "Regalia Cream DG-342", faces: 1, family: "beige", hex: "#dccbb5", page: 129, scene: "/catalogue/300x300/regalia/p128.webp", inScene: false },
  { slug: "regalia-grey-dg-343", name: "Regalia Grey DG-343", faces: 1, family: "grey", hex: "#b9b9b9", page: 130, scene: "/catalogue/300x300/regalia/p129.webp", inScene: false },
  { slug: "regalia-azul-dg-344", name: "Regalia Azul DG-344", faces: 1, family: "blue", hex: "#6a7a95", page: 130, scene: "/catalogue/300x300/regalia/p129.webp", inScene: false },
  { slug: "regalia-cotto-dg-345", name: "Regalia Cotto DG-345", faces: 1, family: "bronze", hex: "#c57b55", page: 130, scene: "/catalogue/300x300/regalia/p129.webp", inScene: false },
];

export const DIGITAL_RUSTIC_300: Entry300[] = [
  { slug: "digital-rustic-dg-3", name: "Digital Rustic DG-3", faces: 1, family: "bronze", hex: "#ba8559", page: 131, scene: "/catalogue/300x300/digital-rustic/p130.webp", inScene: false },
  { slug: "digital-rustic-dg-4", name: "Digital Rustic DG-4", faces: 1, family: "sage", hex: "#a89888", page: 131, scene: "/catalogue/300x300/digital-rustic/p130.webp", inScene: false },
  { slug: "digital-rustic-dg-22", name: "Digital Rustic DG-22", faces: 1, family: "brown", hex: "#865c44", page: 132, scene: "/catalogue/300x300/digital-rustic/p131.webp", inScene: false },
  { slug: "digital-rustic-dg-41", name: "Digital Rustic DG-41", faces: 1, family: "grey", hex: "#bab6b6", page: 133, scene: "/catalogue/300x300/digital-rustic/p132.webp", inScene: false },
  { slug: "digital-rustic-dg-43", name: "Digital Rustic DG-43", faces: 1, family: "white", hex: "#d9d7d6", page: 133, scene: "/catalogue/300x300/digital-rustic/p132.webp", inScene: false },
  { slug: "digital-rustic-dg-62", name: "Digital Rustic DG-62", faces: 1, family: "white", hex: "#e6e7eb", page: 134, scene: "/catalogue/300x300/digital-rustic/p133.webp", inScene: false },
  { slug: "digital-rustic-dg-301", name: "Digital Rustic DG-301", faces: 1, family: "beige", hex: "#ecdbc8", page: 140, scene: "/catalogue/300x300/digital-rustic/p139.webp", inScene: false },
  { slug: "digital-rustic-dg-132", name: "Digital Rustic DG-132", faces: 1, family: "blue", hex: "#7a94c8", page: 144, scene: "/catalogue/300x300/digital-rustic/p143.webp", inScene: false },
  { slug: "digital-rustic-dg-181", name: "Digital Rustic DG-181", faces: 1, family: "grey", hex: "#aba8a5", page: 146, scene: "/catalogue/300x300/digital-rustic/p145.webp", inScene: true },
  { slug: "digital-rustic-dg-151-misty-cotto", name: "Digital Rustic DG-151 Misty Cotto", faces: 4, family: "brown", hex: "#87553b", page: 147, scene: "/catalogue/300x300/digital-rustic/p146.webp", inScene: true },
];

export const PRIME_TERRAZZO_300: Entry300[] = [
  { slug: "prime-terrazzo-pt-101", name: "Prime Terrazzo PT-101", faces: 1, family: "white", hex: "#ebebeb", page: 149, finish: "Structured Luster Effect", scene: "/catalogue/300x300/prime-terrazzo/p148.webp", inScene: false },
  { slug: "prime-terrazzo-pt-102", name: "Prime Terrazzo PT-102", faces: 1, family: "grey", hex: "#b8b9b4", page: 149, finish: "Structured Luster Effect", scene: "/catalogue/300x300/prime-terrazzo/p148.webp", inScene: false },
  { slug: "prime-terrazzo-pt-103", name: "Prime Terrazzo PT-103", faces: 1, family: "white", hex: "#f8f8f8", page: 150, finish: "Structured Luster Effect", scene: "/catalogue/300x300/prime-terrazzo/p149.webp", inScene: false },
  { slug: "prime-terrazzo-pt-104", name: "Prime Terrazzo PT-104", faces: 1, family: "beige", hex: "#e7c5b4", page: 150, finish: "Structured Luster Effect", scene: "/catalogue/300x300/prime-terrazzo/p149.webp", inScene: false },
  { slug: "prime-terrazzo-pt-105", name: "Prime Terrazzo PT-105", faces: 1, family: "white", hex: "#f5f5f5", page: 151, finish: "Structured Luster Effect", scene: "/catalogue/300x300/prime-terrazzo/p150.webp", inScene: false },
  { slug: "prime-terrazzo-pt-106", name: "Prime Terrazzo PT-106", faces: 1, family: "white", hex: "#fcfcfd", page: 151, finish: "Structured Luster Effect", scene: "/catalogue/300x300/prime-terrazzo/p150.webp", inScene: false },
  { slug: "prime-terrazzo-pt-107", name: "Prime Terrazzo PT-107", faces: 1, family: "white", hex: "#fcfcfc", page: 152, finish: "Structured Luster Effect", scene: "/catalogue/300x300/prime-terrazzo/p151.webp", inScene: true },
];

export const INLAY_300: Entry300[] = [
  { slug: "inlay-in-101", name: "Inlay IN-101", faces: 1, family: "white", hex: "#f8f8f7", page: 154, finish: "Embossed Art Effect", scene: "/catalogue/300x300/inlay/p153.webp", inScene: true },
  { slug: "inlay-in-102", name: "Inlay IN-102", faces: 1, family: "white", hex: "#f9f7f5", page: 155, finish: "Embossed Art Effect", scene: "/catalogue/300x300/inlay/p154.webp", inScene: true },
  { slug: "inlay-in-103", name: "Inlay IN-103", faces: 1, family: "white", hex: "#fbfcfb", page: 156, finish: "Embossed Art Effect", scene: "/catalogue/300x300/inlay/p155.webp", inScene: true },
  { slug: "inlay-in-104", name: "Inlay IN-104", faces: 1, family: "white", hex: "#f8f8f8", page: 157, finish: "Embossed Art Effect", scene: "/catalogue/300x300/inlay/p156.webp", inScene: true },
  { slug: "inlay-in-105", name: "Inlay IN-105", faces: 1, family: "white", hex: "#fefefd", page: 158, finish: "Embossed Art Effect", scene: "/catalogue/300x300/inlay/p157.webp", inScene: true },
  { slug: "inlay-in-106", name: "Inlay IN-106", faces: 1, family: "white", hex: "#fefdfe", page: 159, finish: "Embossed Art Effect", scene: "/catalogue/300x300/inlay/p158.webp", inScene: true },
  { slug: "inlay-in-107", name: "Inlay IN-107", faces: 1, family: "charcoal", hex: "#040808", page: 160, finish: "Embossed Art Effect", scene: "/catalogue/300x300/inlay/p159.webp", inScene: true },
  { slug: "inlay-in-108", name: "Inlay IN-108", faces: 1, family: "white", hex: "#ebe3d9", page: 161, finish: "Embossed Art Effect", scene: "/catalogue/300x300/inlay/p160.webp", inScene: true },
];

export const PLAIN_ANTISKID_300: Entry300[] = [
  { slug: "running-plain-white-100", name: "Running Plain White 100", faces: 1, family: "white", hex: "#fefefe", page: 162 },
  { slug: "running-plain-ivory-200", name: "Running Plain Ivory 200", faces: 1, family: "white", hex: "#fff6db", page: 162 },
  { slug: "running-plain-sky-blue-400", name: "Running Plain Sky Blue 400", faces: 1, family: "teal", hex: "#b3e2f7", page: 162 },
  { slug: "special-plain-a-blue-700", name: "Special Plain A-Blue 700", faces: 1, family: "blue", hex: "#6b7ab9", page: 162 },
  { slug: "special-plain-terracotta-800", name: "Special Plain Terracotta 800", faces: 1, family: "brown", hex: "#884b37", page: 162 },
  { slug: "special-plain-magenta-1100", name: "Special Plain Magenta 1100", faces: 1, family: "mauve", hex: "#eeacbb", page: 162 },
  { slug: "special-plain-black-1200", name: "Special Plain Black 1200", faces: 1, family: "charcoal", hex: "#262628", page: 162 },
  { slug: "running-anti-skid-grey-351", name: "Running Anti-Skid Grey 351", faces: 1, family: "grey", hex: "#c7c8c8", page: 162, finish: "Anti-Skid" },
  { slug: "special-anti-skid-terracotta-851", name: "Special Anti-Skid Terracotta 851", faces: 1, family: "brown", hex: "#896b64", page: 162, finish: "Anti-Skid" },
  { slug: "copper-cloudy", name: "Copper Cloudy", faces: 1, family: "bronze", hex: "#f2ac58", page: 162 },
];

