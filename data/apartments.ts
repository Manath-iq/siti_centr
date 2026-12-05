import { imagePath } from "../lib/images";

export type Apartment = {
  id: string;
  title: string;
  area: string;
  minArea: number;
  image: string;
  note: string;
};

// Snapshot of the existing site. Room classifications and availability need owner confirmation.
export const apartments: Apartment[] = [
  {
    id: "studio-1",
    title: "Студия №1",
    area: "24,3–24,9",
    minArea: 24.3,
    image: imagePath("plan-studio-1.png"),
    note: "Балкон 2 м²",
  },
  {
    id: "studio-2",
    title: "Студия №2",
    area: "47,7–48,2",
    minArea: 47.7,
    image: imagePath("plan-studio-2.png"),
    note: "Балкон 2 м²",
  },
  {
    id: "studio-3",
    title: "Студия №3",
    area: "33,5–34,9",
    minArea: 33.5,
    image: imagePath("plan-studio-3.png"),
    note: "Балкон 2,4 м²",
  },
  {
    id: "studio-4",
    title: "Студия №4",
    area: "24,9–25,3",
    minArea: 24.9,
    image: imagePath("plan-studio-4.png"),
    note: "Балкон 2,1 м²",
  },
  {
    id: "studio-5",
    title: "Студия №5",
    area: "22,1–22,4",
    minArea: 22.1,
    image: imagePath("plan-studio-5.png"),
    note: "Балкон 2,1 м²",
  },
  {
    id: "layout-2-1",
    title: "Планировка 45,8 м²",
    area: "45,8–46,7",
    minArea: 45.8,
    image: imagePath("plan-2-1.png"),
    note: "Балкон 2,3 м²",
  },
  {
    id: "layout-2-2",
    title: "Планировка 45,8 м² · вариант 2",
    area: "45,8–46,7",
    minArea: 45.8,
    image: imagePath("plan-2-2.png"),
    note: "Балкон 2,2 м²",
  },
  {
    id: "layout-2-3",
    title: "Планировка 45,3 м²",
    area: "45,3–46,3",
    minArea: 45.3,
    image: imagePath("plan-2-3.png"),
    note: "Балкон 2,2 м²",
  },
  {
    id: "layout-2-4",
    title: "Планировка 41,3 м²",
    area: "41,3–41,7",
    minArea: 41.3,
    image: imagePath("plan-2-4.png"),
    note: "Балкон 4,6 м²",
  },
  {
    id: "layout-2-5",
    title: "Планировка 47,6 м²",
    area: "47,6",
    minArea: 47.6,
    image: imagePath("plan-2-5.png"),
    note: "Без балкона",
  },
  {
    id: "layout-2-6",
    title: "Планировка 46,8 м²",
    area: "46,8–47,7",
    minArea: 46.8,
    image: imagePath("plan-2-6.png"),
    note: "Балкон 4,1 м²",
  },
  {
    id: "layout-3-1",
    title: "Планировка 62,7 м² · вариант 1",
    area: "62,7–64",
    minArea: 62.7,
    image: imagePath("plan-3-1.png"),
    note: "Балкон 2,3 м²",
  },
  {
    id: "layout-3-2",
    title: "Планировка 62,7 м² · вариант 2",
    area: "62,7–64",
    minArea: 62.7,
    image: imagePath("plan-3-2.png"),
    note: "Балкон 2,2 м²",
  },
  {
    id: "layout-3-3",
    title: "Планировка 63,1 м²",
    area: "63,1–63,6",
    minArea: 63.1,
    image: imagePath("plan-3-3.png"),
    note: "Балкон 4,3 м²",
  },
  {
    id: "layout-4",
    title: "Планировка 67,7 м²",
    area: "от 67,7",
    minArea: 67.7,
    image: imagePath("plan-4.png"),
    note: "Балкон 4,5 м²",
  },
];
