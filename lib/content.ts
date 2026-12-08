import type {
  CoupleInfo,
  GalleryPhoto,
  NavSection,
  Photo,
  TimelineEvent,
  Wish,
  YearMoment,
} from "./types";

export const couple: CoupleInfo = {
  partnerOne: "Ekta",
  partnerTwo: "Arvind",
  weddingDate: "2020-12-08",
  anniversaryDate: "2026-12-08",
  yearsTogether: 6,
};

export const siteUrl = "https://ekta-arvind-wedding-anniversary.vercel.app";

export const coupleNames = `${couple.partnerOne} & ${couple.partnerTwo}`;

export const music = {
  welcome: "/music/welcome-music.mp4",
  theme: "/music/wedding-theme.m4a",
  volume: 0.5,
};

const img = (file: string, width: number, height: number, alt: string, focus?: string): Photo => ({
  src: `/images/photos/${file}`,
  width,
  height,
  alt,
  focus,
});

export const photos = {
  hero: img("hero.jpg", 853, 1280, `${coupleNames} in wedding garlands`, "50% 22%"),
  finale: img("finale.jpg", 1167, 1280, `${coupleNames} — forever together`, "50% 8%"),
};

export const navSections: NavSection[] = [
  { id: "hero", label: "Welcome" },
  { id: "journey", label: "Our Journey" },
  { id: "wedding", label: "Wedding Rasams" },
  { id: "gallery", label: "Memories" },
  { id: "together", label: "Six Years" },
  { id: "celebrate", label: "Celebrate" },
  { id: "wishes", label: "Wishes Wall" },
  { id: "forever", label: "Forever" },
];

export const hero = {
  subtitle:
    "Six years of laughter, love and a thousand little forevers — and our favourite chapter is still being written.",
};

export const timeline: TimelineEvent[] = [
  {
    id: "haldi",
    date: "Dec 2020",
    title: "The Haldi Glow",
    caption: "Turmeric, laughter and a heart full of butterflies.",
    icon: "sparkles",
    photo: img("journey-1.jpg", 960, 1280, "Ekta glowing at her haldi ceremony", "50% 18%"),
  },
  {
    id: "varmala",
    date: "08 Dec 2020",
    title: "Two Hearts, One Garland",
    caption: "The moment we chose each other, forever.",
    icon: "rings",
    photo: img("journey-2.jpg", 853, 1280, "Exchanging varmala garlands", "50% 22%"),
  },
  {
    id: "vows",
    date: "08 Dec 2020",
    title: "Seven Sacred Vows",
    caption: "Promises made before the holy fire.",
    icon: "hands",
    photo: img("journey-3.jpg", 1280, 853, "Wedding rituals together", "50% 40%"),
  },
  {
    id: "family",
    date: "Together",
    title: "Blessings All Around",
    caption: "Surrounded by family, love and laughter.",
    icon: "home",
    photo: img("journey-4.jpg", 1156, 868, `${coupleNames} together on a celebration stage`, "50% 45%"),
  },
  {
    id: "adventures",
    date: "Adventures",
    title: "New Paths Together",
    caption: "Every trail is better with your hand in mine.",
    icon: "plane",
    photo: img("journey-5.jpg", 720, 1280, `${coupleNames} in the forest`, "50% 48%"),
  },
  {
    id: "joys",
    date: "Little Joys",
    title: "Moments That Matter",
    caption: "Little smiles that make life brighter.",
    icon: "star",
    photo: img("journey-6.jpg", 914, 1280, "A family day out by the hills", "50% 38%"),
  },
  {
    id: "six",
    date: "08 Dec 2026",
    title: "Six Years of Forever",
    caption: "And we’re only getting started.",
    icon: "cake",
    photo: img("journey-7.jpg", 885, 1280, "Together among the trees", "50% 45%"),
  },
];

const g = (n: number, width: number, height: number, caption: string, alt = caption): GalleryPhoto => ({
  ...img(`gallery-${String(n).padStart(2, "0")}.jpg`, width, height, alt),
  caption,
});

export const gallery: GalleryPhoto[] = [
  g(1, 853, 1280, "The radiant bride", "Ekta in her bridal red and gold"),
  g(2, 853, 1280, "Hands joined forever", "Hands joined during the wedding rituals"),
  g(3, 853, 1280, "The sacred sindoor", "Arvind applying sindoor during the ceremony"),
  g(4, 750, 1124, "Family blessings", `${coupleNames} with family`),
  g(5, 853, 1280, "Bridal elegance", "Ekta in bridal jewellery"),
  g(6, 720, 1280, "Into the green", "Walking together on a forest trail"),
  g(7, 853, 1280, "Draped in red and gold", "Ekta wearing her wedding garland"),
  g(8, 750, 1124, "Smiles all around", `${coupleNames} smiling together`),
  g(10, 853, 1280, "Flowers and dreams", "Ekta holding a bouquet"),
  g(11, 750, 1124, "Together, always", `${coupleNames} side by side`),
  g(12, 853, 1280, "A bride’s soft smile", "Ekta smiling in her wedding attire"),
];

export const together = {
  message:
    "Six years of choosing each other — on the easy days, the hard days, and every ordinary day in between.",
};

export const yearMoments: YearMoment[] = [
  { year: 1, caption: "Just married", photo: img("gallery-03.jpg", 853, 1280, "The sindoor ceremony", "50% 42%") },
  { year: 2, caption: "Hearts at home", photo: img("gallery-04.jpg", 750, 1124, `${coupleNames} with family`, "50% 30%") },
  { year: 3, caption: "Counting blessings", photo: img("journey-4.jpg", 1156, 868, `${coupleNames} on a celebration stage`, "50% 50%") },
  { year: 4, caption: "Wandering together", photo: img("gallery-06.jpg", 720, 1280, "Walking on a forest trail", "50% 62%") },
  { year: 5, caption: "Little joys", photo: img("journey-6.jpg", 914, 1280, "A family day out by the hills", "50% 40%") },
  { year: 6, caption: "Forever us", photo: img("journey-7.jpg", 885, 1280, "Together among the trees", "50% 45%") },
];

export const readyWishes: { label: string; message: string }[] = [
  {
    label: "Lifetime of love 💕",
    message: `Happy 6th anniversary, ${couple.partnerOne} & ${couple.partnerTwo}! Wishing you a lifetime of love, laughter and endless togetherness.`,
  },
  {
    label: "Made for each other 💑",
    message: "Six years and you still look at each other like it's the very first day. Truly made for each other — happy anniversary!",
  },
  {
    label: "God bless you both 🙏",
    message: "May God bless your beautiful jodi with health, happiness and prosperity. Happy wedding anniversary!",
  },
  {
    label: "Shubh varshgaanth 🌸",
    message: "Shaadi ki saalgirah ki dher saari shubhkaamnayein! Aapki jodi hamesha salamat rahe aur pyaar yun hi badhta rahe. ❤️",
  },
  {
    label: "Here's to many more 🥂",
    message: "Cheers to six wonderful years — and to sixty more! May every year bring you closer than the last.",
  },
  {
    label: "Couple goals ✨",
    message: "You two are the definition of couple goals. Thank you for showing us what real love looks like. Happy anniversary!",
  },
  {
    label: "Forever & always ♾️",
    message: "From the seven pheras to six beautiful years — may your love story keep getting sweeter, forever and always.",
  },
  {
    label: "Stay blessed 💐",
    message: "Wishing the most adorable couple a very happy anniversary. Stay blessed, stay happy and keep smiling together!",
  },
];

export const celebration = {
  heading: "Cheers to Six Beautiful Years",
  wish: "May your love keep growing brighter, your laughter louder, and your hearts ever closer.",
  button: "Celebrate Our Love",
};

export const seedWishes: Wish[] = [
  {
    id: "seed-1",
    name: "Mummy & Papa",
    message: "Six years of watching you two grow together has been our greatest joy. Stay blessed, always.",
    createdAt: "2026-12-08T06:00:00.000Z",
    hearts: 12,
  },
];

export const finale = {
  closing:
    "Through every season, every sunrise and every heartbeat — it has always been you, and it will always be you.",
  signature: "Happy 6th Anniversary",
};
