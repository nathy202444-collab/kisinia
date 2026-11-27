import { BranchInfo, GalleryPhoto, MenuCategory, MenuItem } from '../types';

export const KISINIA_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrDrS0KyrtjzAoyO8H140sFhFOpgvx_L_uwNJscvR0yRs5850Zi4ZQUU4ujUZgEXBwb_A3KiFjBnOqMH3iZeizfWNEJeam0E4BMl8nGgx0JBOy-A2XbdpTadAlVPMOiCzsN-5wh_r8E7h_Ro_0dhyA__FZEDXvI9HokAm6YinrEaEEP_DRas_Ot7l4RVGf-wxGwAWmUCOuOJqbfKQkE-fyX5DnNzEW7Iu2cuKUywNAhzJz9TCEpZtNxCq9Ji',
  platterMain:
    'https://lh3.googleusercontent.com/aida/ALJJyrD4HiYluDXabvxC3sPoSRJwyZ5yDucWRfWX3-NmHjxOgRzpV7-AdqjiJkVCuGzfI-R-qpJU7cHQbch1yxRS0RWPF-XPMwL0F-o36ijCoBO3krEITFdjne6aNN7jn8Y-ywpIkWwKgpC_F0wYRy7aSCOAthhru01C6-47dnzwEujtPK9HCEBgv4gqx8gZ4rZjdcPUrARQ7LaCiyI7wG7EpOpfxbafcmlvDPC8p3VDMPdtHqi-hTeFOXDDmjNz',
  woodenTray:
    'https://lh3.googleusercontent.com/aida/ALJJyrAg4JGnJmYathW3Wf0sW-ujNvhiyQrod5Z3N4sE45v4CwWWykhBTMFiyvz-g5_Ci3O5VOXOAAiwKuFGzPJQDzSoav-bDAFJD8ySQ-B2qlmdhikg8BLG4wJB9YKQoU4JG-D0F7iS82klOpffP3SSnQRhkhWOjRRWC4D_IuzP99eRgUz8p82opPbTpYSfM7nMExXFZO1pg1bxRIU8-BjgPaq-5XFP9WzRwrqseXVJTtdsRxVcyiF5SH7xzyzB',
  pilau:
    'https://lh3.googleusercontent.com/aida/ALJJyrB0nfcR829wJU9fi-j9LLFpoK0srAaClKC_dw3BIIlmjNjZBytKb9UYqKYRdWUvzSdGMeyoFivbYW1H63qkjPUNK90fwqKiGLk4CMt1f0DzxoXcHodHnUVG1V40YygEu_13UEZW7HBFaiAIn0npcknB1RAOSXMGYHTvspnmE99EWIS5yTsRKaSyWM-PpWCY7W_zQk7CK76pBGO9dGRzGMShlyQiR4u_jwkQhy8-H9LdXHM8Sg',
  mbuzi:
    'https://lh3.googleusercontent.com/aida/ALJJyrBj80ZQaOtZw51ndXFsKSAtsqBluHxawxigZKlrRLCvXWwc5jpRA12gJ7vGz-0ohxFIgOfLQYBywErQnMp0v2k2bmsPfuc9grLOw7I8eMTV2DTtCGXQWchh_k3mBd0dybwWpo2o90fJlF2nWQkLH3Sr720uUyaXEsUk--80x0gwlx3NsohGiJ3BY1T9g-MYSOtBIxjNx5ZHsU68oGABZWFttRYXHd9FvIX0jaIORhreNj1SwA',
  grill:
    'https://lh3.googleusercontent.com/aida/ALJJyrAEWg47B3pXwDFn_V62qTKX6TXvSe_LAT3cda_KZikTK-NyxMFA_qRyBOOTD6F4DUn57S647_6W0bmtL-O-EV2qIBdNoVYmxVYiUEhI4yhsMzd9plwqDo1QyrhVrZOIaQadwDT6JQsbZaOZwwc7e2OtcAdLrwsSpEmd6IBOncC6ORzy4K-j1H_cO3uVUvqGJZhBRMf6c3hmILmFGWivJ3U1T-Z4w9uLB4FOqeV7tw3dKxd_9A',
  drinks:
    'https://lh3.googleusercontent.com/aida/ALJJyrANFO0_Qwk1vfixLNxax46dXSLW65alHScxorrOnSzAJOkHXUCsjFu4Ao0K7Lbu0pXcSRMicu5YhN_OouTs5Ru5K7ieAZ7HKFABziT0Lc1wiNJSJjF6lbc5L7QO0TpZZCgNc1YvN2hVpswhU9ujs9iyEN1yv4SDqXEKgWM6ftdSoB7jKeAKgmdoIZJskV3UF1g18JUH80WOjgtHCg0dCJn-ivQsXuVWZgdD0lX-3OoBPjSmSiQ',
  interiorDining:
    'https://lh3.googleusercontent.com/aida/ALJJyrAA3cGsv3PumvpG17IJFA178OMO_kPmvM4dTzxJWYrZ-3HxDLVw-JCg83YI7WUY5_rBtGrSdp1hznS-lqOK2lSEKCdqbhOqZqzbpvsjDfcaXBcW8-JeTudh3TxUuYNxkz0ILTcWTv5PQOsLd4eaVjYUGVH3BCv3gVINt6Ty7NO55oSWVakxA5ArwZk3xQh7EddlroQuSlCNng8NJBb4cAzrdC4AcNTochaJZ7x9-keklO04coIlG6SuWYU',
  chefPrep:
    'https://lh3.googleusercontent.com/aida/ALJJyrByFwdPwQopL3t1zJkKfRkUN1PowKR6sr0uSKdmvJhCMvYDZ6Wr8s_s2z-a_yCddvMG9XbESh4Uat9O23e8PjrAA0dIFb60T5MSo5M2Rla6l2ObQAaQ1lRMzHGELtN9vmVQLys8Xn0deD0qHvhq5zkkIDm5-gNZOIPFrzl2d-LSaIR1-5XoNlUVIEghfJqzG92_SuMmwghPxAhus3G3H9cTbMcNiY5MJwS7MJr_08ZiMPETUw',
  branchGoba:
    'https://lh3.googleusercontent.com/aida/ALJJyrBot5oLZEAN-S46JmUVrBr3o296FhKXFMlxQqyz0dbhMtaGMzrtKWZa8V4ty0faolYfI7XGCk2HMfbko-qeukIm8O6pAHDaOaBmybRYfJdRNL3CLpe8mqY2Dx2a73xTGGYhi1fT1cbf4muTL5Q2LRw3UtE5vwqWfusIfCbaRRXweA1Ha_xiDGE7an6UN_4SLe2LSVGzoMCo2inNwbW201qqKjUKJ5kIdP3MWsLcgcukC-L9Uqw',
  branchMlimani:
    'https://lh3.googleusercontent.com/aida/ALJJyrDjBcJ6UqP81rF-vPXKKUJ1FWHjwT5Ht0_dWkLC8E97PcPJd5YY5fxjwB32XFv_TJPZvBnSRtaJSpE3Tjzu5vtHEFJgdExkUojR3L02OcoAI5Z859QyRMZ9fGZXyDOGmK1POd_LWnrEXVWD9l3goAK1Z2KpdnT7eHGoBCjwA-Ota4_uB8hPQPecghmIECTS27X-Bq8bb_c1kPaJf81Ime0b27Lqezf3UPMji1HbsSeHRpe5vgeYE85J9oX1',
  signatureTable:
    'https://lh3.googleusercontent.com/aida/ALJJyrCwiJdr8g4IFZGezEVo5RL7H7rLcorQoNWyKnz96OFXbzjoY9ee4B39NKuw75_seHNKs9_VKGGtYsK_75TEzAHB_CA9rCw36MnMj1cmwB6i3cUKmAdXjUM2VkWCFHKTAgUP7MBx2pfB_sTbkgOpKWQnjG1gpW19qu8p0q5AQAqS2hyK8_NSPah70N19UDcteW1w1kMT3WMZDD_fEkGWOCUJ08pi6DQbQYNExEcn2yJYZ9qbdRTGZjAgGs0',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'platters',
    name: 'Kisinia Platters',
    shortName: 'Kisinia Platters',
    description: 'Generous shared trays for groups and celebrations.',
    image: KISINIA_IMAGES.platterMain,
  },
  {
    id: 'mbuzi',
    name: 'Mbuzi Specials',
    shortName: 'Mbuzi Specials',
    description: 'Tender slow-roasted and charcoal-grilled goat cuts.',
    image: KISINIA_IMAGES.mbuzi,
  },
  {
    id: 'rice',
    name: 'Rice & Meals',
    shortName: 'Rice & Meals',
    description: 'Fragrant spiced pilau, biriani, and accompaniments.',
    image: KISINIA_IMAGES.pilau,
  },
  {
    id: 'grill',
    name: 'Grill & BBQ',
    shortName: 'Grill & BBQ',
    description: 'Smoky mishkaki, chicken cuts, and nyama choma.',
    image: KISINIA_IMAGES.grill,
  },
  {
    id: 'drinks',
    name: 'Refreshments',
    shortName: 'Refreshments',
    description: 'Fresh tropical juices, mocktails, and chilled sodas.',
    image: KISINIA_IMAGES.drinks,
  },
];

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 'kisinia-family-platter',
    name: 'Kisinia Family Platter',
    category: 'platters',
    price: 68000,
    description:
      'Sample price · Charcoal goat, spiced chicken, pilau, plantains & kachumbari.',
    servingInfo: 'Serves 4–5 · Sample dish',
    image: KISINIA_IMAGES.platterMain,
    isSpecial: true,
    availableToday: true,
    spiceLevel: 'Medium',
    prepMinutes: 30,
  },
  {
    id: 'mbuzi-choma-ndizi',
    name: 'Mbuzi Choma & Ndizi',
    category: 'mbuzi',
    price: 32000,
    description:
      'Sample price · Tender roasted goat ribs with crispy fried plantains and lime.',
    servingInfo: 'Serves 1–2 · Sample dish',
    image: KISINIA_IMAGES.mbuzi,
    isSpecial: true,
    availableToday: true,
    spiceLevel: 'Mild',
    prepMinutes: 25,
  },
  {
    id: 'dar-beef-pilau-special',
    name: 'Dar Beef Pilau Special',
    category: 'rice',
    price: 18000,
    description:
      'Sample price · Aromatic spiced basmati rice with braised beef and kachumbari.',
    servingInfo: 'Single plate · Sample dish',
    image: KISINIA_IMAGES.pilau,
    isSpecial: true,
    availableToday: true,
    spiceLevel: 'Medium',
    prepMinutes: 15,
  },
  {
    id: 'kisinia-duo-tray',
    name: 'Kisinia Duo Tray',
    category: 'platters',
    price: 42000,
    description:
      'Charcoal beef mishkaki, half grilled chicken, spiced pilau, chips masala & fresh salsa.',
    servingInfo: 'Serves 2–3 · Sample dish',
    image: KISINIA_IMAGES.woodenTray,
    isSpecial: false,
    availableToday: true,
    spiceLevel: 'Medium',
    prepMinutes: 25,
  },
  {
    id: 'grand-karamu-feast',
    name: 'Grand Karamu Feast Tray',
    category: 'platters',
    price: 110000,
    description:
      'Full celebration kisinia with mbuzi ribs, beef mishkaki, whole grilled chicken, coastal pilau, roasted ndizi & two sauces.',
    servingInfo: 'Serves 6–8 · Celebration tray',
    image: KISINIA_IMAGES.signatureTable,
    isSpecial: false,
    availableToday: true,
    spiceLevel: 'Medium',
    prepMinutes: 40,
  },
  {
    id: 'mbuzi-wet-fry-ugali',
    name: 'Mbuzi Wet Fry & Ugali',
    category: 'mbuzi',
    price: 28000,
    description:
      'Slow-simmered goat cuts tossed with sweet bell peppers, onions, fresh coriander, and warm white ugali.',
    servingInfo: 'Single generous portion',
    image: KISINIA_IMAGES.mbuzi,
    isSpecial: false,
    availableToday: true,
    spiceLevel: 'Hot',
    prepMinutes: 25,
  },
  {
    id: 'coastal-chicken-biriani',
    name: 'Coastal Chicken Biriani',
    category: 'rice',
    price: 20000,
    description:
      'Layered saffron-kissed basmati rice with spiced roast chicken leg, caramelized onions & chilled raita.',
    servingInfo: 'Single plate · Friday & daily favourite',
    image: KISINIA_IMAGES.pilau,
    isSpecial: false,
    availableToday: true,
    spiceLevel: 'Medium',
    prepMinutes: 18,
  },
  {
    id: 'chips-mayai-kuku',
    name: 'Chips Masala & Charcoal Kuku',
    category: 'rice',
    price: 22000,
    description:
      'Crispy hand-cut potatoes tossed in tomato-garlic masala alongside quarter flame-grilled chicken.',
    servingInfo: 'Single plate · Comfort classic',
    image: KISINIA_IMAGES.woodenTray,
    isSpecial: false,
    availableToday: true,
    spiceLevel: 'Medium',
    prepMinutes: 20,
  },
  {
    id: 'mishkaki-skewers-board',
    name: 'Smoky Beef Mishkaki Board',
    category: 'grill',
    price: 26000,
    description:
      'Six tender marinated beef skewers seared over hardwood charcoal with tamarind glaze and toasted chapati.',
    servingInfo: '6 skewers · Great for sharing',
    image: KISINIA_IMAGES.grill,
    isSpecial: false,
    availableToday: true,
    spiceLevel: 'Medium',
    prepMinutes: 20,
  },
  {
    id: 'kuku-choma-half',
    name: 'Half Kuku Choma & Chips',
    category: 'grill',
    price: 24000,
    description:
      'Citrus-garlic marinated half chicken grilled over open flame, served with golden fries and pili-pili.',
    servingInfo: 'Serves 1–2',
    image: KISINIA_IMAGES.chefPrep,
    isSpecial: false,
    availableToday: true,
    spiceLevel: 'Mild',
    prepMinutes: 25,
  },
  {
    id: 'passion-mint-cooler',
    name: 'Fresh Passion & Mint Cooler',
    category: 'drinks',
    price: 7000,
    description:
      'Pressed Tanzanian passion fruit over crushed ice with garden mint and a hint of lime.',
    servingInfo: '450ml chilled glass',
    image: KISINIA_IMAGES.drinks,
    isSpecial: false,
    availableToday: true,
    prepMinutes: 5,
  },
  {
    id: 'tamarind-ginger-spritz',
    name: 'Ukwaju Ginger Spritz',
    category: 'drinks',
    price: 8000,
    description:
      'House-steeped coastal tamarind (ukwaju) balanced with fresh ginger root and sparkling soda.',
    servingInfo: '450ml chilled glass',
    image: KISINIA_IMAGES.drinks,
    isSpecial: false,
    availableToday: true,
    prepMinutes: 5,
  },
];

export const BRANCHES: BranchInfo[] = [
  {
    id: 'mlimani',
    locationNumber: 'Location 01',
    title: 'KISINIA — MLIMANI',
    shortName: 'Mlimani City',
    area: 'Mlimani City area, Dar es Salaam.',
    address: 'Sam Nujoma Road, Mlimani City Precinct, Dar es Salaam',
    hours: 'Daily · 11:00 AM – 11:00 PM',
    whatsappDisplay: '+255 685 919 313',
    whatsappDigits: '255685919313',
    email: 'mlimani@kisinia.co.tz',
    image: KISINIA_IMAGES.branchMlimani,
    highlights: [
      'Group platter tables for 4–14 guests',
      'Lunch express & evening charcoal grill',
      'Easy parking & direct pickup counter',
    ],
    coordinatesLabel: '6.7745° S, 39.2198° E',
    mapQuery: 'Mlimani+City+Dar+es+Salaam',
  },
  {
    id: 'goba',
    locationNumber: 'Location 02',
    title: 'KISINIA — GOBA',
    shortName: 'Goba Dangote',
    area: 'Goba Dangote, Dar es Salaam.',
    address: 'Goba Road, Dangote Junction, Kinondoni, Dar es Salaam',
    hours: 'Daily · 11:30 AM – 11:30 PM',
    whatsappDisplay: '+255 685 919 313',
    whatsappDigits: '255685919313',
    email: 'goba@kisinia.co.tz',
    image: KISINIA_IMAGES.branchGoba,
    highlights: [
      'Open-air evening courtyard seating',
      'Weekend live charcoal pit & family trays',
      'Fast neighbourhood delivery across Goba & Mbezi',
    ],
    coordinatesLabel: '6.7312° S, 39.1804° E',
    mapQuery: 'Goba+Dar+es+Salaam',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Signature Kisinia Shared Tray',
    category: 'platters',
    categoryLabel: 'Platters & Food',
    caption:
      'Charcoal-grilled cuts, golden ndizi, spiced pilau, and crisp kachumbari arranged for the whole table.',
    image: KISINIA_IMAGES.platterMain,
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Evening Dining Room at Kisinia',
    category: 'dining',
    categoryLabel: 'Dining & Atmosphere',
    caption:
      'Warm bronze lighting and unhurried communal tables built for evening conversations.',
    image: KISINIA_IMAGES.interiorDining,
    aspect: 'wide',
  },
  {
    id: 'gal-3',
    title: 'Plating Fresh off the Grill',
    category: 'kitchen',
    categoryLabel: 'Kitchen & Fire',
    caption:
      'Every platter leaves the pass hot, carved to share, and finished with fresh lime and herbs.',
    image: KISINIA_IMAGES.chefPrep,
    aspect: 'square',
  },
  {
    id: 'gal-4',
    title: 'Hardwood Charcoal Flame',
    category: 'kitchen',
    categoryLabel: 'Kitchen & Fire',
    caption:
      'Slow-seared beef mishkaki and marinated ribs over glowing East African hardwood embers.',
    image: KISINIA_IMAGES.grill,
    aspect: 'square',
  },
  {
    id: 'gal-5',
    title: 'Wooden Platter Service',
    category: 'platters',
    categoryLabel: 'Platters & Food',
    caption:
      'Crafted wooden trays paired with dipping sauces, roasted plantains, and warm flatbread.',
    image: KISINIA_IMAGES.woodenTray,
    aspect: 'square',
  },
  {
    id: 'gal-6',
    title: 'Tropical Pressed Refreshments',
    category: 'platters',
    categoryLabel: 'Platters & Food',
    caption:
      'Cold-pressed passion, mango, and ukwaju coolers poured fresh throughout service.',
    image: KISINIA_IMAGES.drinks,
    aspect: 'square',
  },
  {
    id: 'gal-7',
    title: 'Goba Courtyard Hospitality',
    category: 'dining',
    categoryLabel: 'Dining & Atmosphere',
    caption:
      'Breezy outdoor terrace seating at our Goba Dangote branch for sunset dinners.',
    image: KISINIA_IMAGES.branchGoba,
    aspect: 'wide',
  },
  {
    id: 'gal-8',
    title: 'Mlimani Dining Lounge',
    category: 'dining',
    categoryLabel: 'Dining & Atmosphere',
    caption:
      'Welcoming tables near Mlimani City for team lunches, birthdays, and weekend catch-ups.',
    image: KISINIA_IMAGES.branchMlimani,
    aspect: 'wide',
  },
  {
    id: 'gal-9',
    title: 'Coastal Spiced Pilau',
    category: 'platters',
    categoryLabel: 'Platters & Food',
    caption:
      'Whole cardamom, cloves, and caramelized shallots folded into fragrant long-grain basmati.',
    image: KISINIA_IMAGES.pilau,
    aspect: 'square',
  },
];

export function formatTZS(amount: number): string {
  return `TZS ${amount.toLocaleString('en-US')}`;
}
