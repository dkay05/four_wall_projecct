import type { MediaId } from "./media";

/** Sample entries. Replace titles, rooms and details here only. */
export type Project = {
  number: string;
  room: string;
  title: string;
  detail: string;
  media: MediaId;
};

export const projects: Project[] = [
  {
    number: "01",
    room: "Living Room",
    title: "Natural Oak",
    detail: "warm grain, tactile finish",
    media: "PROJECT-01",
  },
  {
    number: "02",
    room: "Lounge",
    title: "A Study in Contrast",
    detail: "warm 2700K ambient light",
    media: "PROJECT-02",
  },
  {
    number: "03",
    room: "Residence",
    title: "Soft Neutrals",
    detail: "linen, stone and daylight",
    media: "PROJECT-03",
  },
  {
    number: "04",
    room: "Workspace",
    title: "Quiet Order",
    detail: "planned for focus",
    media: "PROJECT-04",
  },
];
