export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
  focus?: string;
}

export interface GalleryPhoto extends Photo {
  caption: string;
}

export type TimelineIcon = "rings" | "home" | "plane" | "hands" | "sparkles" | "star" | "cake";

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  caption: string;
  icon: TimelineIcon;
  photo: Photo;
}

export interface YearMoment {
  year: number;
  caption: string;
  photo: Photo;
}

export interface CoupleInfo {
  partnerOne: string;
  partnerTwo: string;
  weddingDate: string;
  anniversaryDate: string;
  yearsTogether: number;
}

export interface Wish {
  id: string;
  name: string;
  message: string;
  createdAt: string;
  hearts: number;
}

export interface NewWish {
  name: string;
  message: string;
}

export interface NavSection {
  id: string;
  label: string;
}

export interface WeddingChapter {
  id: string;
  label: string;
  hindi: string;
  blurb: string;
  photos: GalleryPhoto[];
}
