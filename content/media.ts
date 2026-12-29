/**
 * Every image and video slot on the site.
 *
 * To fill a slot: put the file in /public/media and set `src`, e.g.
 *   src: "/media/project-01.jpg"
 * The file renders in exactly the same box as the placeholder, so nothing moves.
 *
 * The current pictures are AI-generated (Gemini) stand-ins.
 * TODO before launch: replace PROJECT-* and STORE-* with real photos.
 *
 * `width` / `height` are the export sizes. Those marked "video ratio" were
 * changed from the original brief to match the crop used in the reference video.
 */
export type MediaTone = "light" | "dark" | "maroon";

export type MediaItem = {
  id: string;
  kind: "image" | "video";
  width: number;
  height: number;
  /** What belongs here. Shown in the placeholder. */
  note: string;
  /** Extra file requirements. Shown in the placeholder. */
  spec?: string;
  /** Alt text used once a real file is supplied. */
  alt: string;
  tone?: MediaTone;
  src?: string;
};

export const media = {
  "HERO-VIDEO": {
    id: "HERO-VIDEO",
    kind: "video",
    width: 1920,
    height: 1080,
    note: "Slow pan through a warm, sunlit living room",
    spec: "MP4 H.264, muted loop, 8-15 s, under 8 MB",
    alt: "Slow pan through a warm, sunlit living room",
    tone: "dark",
    src: "",
  },
  "HERO-VIDEO-MOBILE": {
    id: "HERO-VIDEO-MOBILE",
    kind: "video",
    width: 1080,
    height: 1920,
    note: "Vertical crop of the same room",
    spec: "MP4 H.264, under 5 MB",
    alt: "Slow pan through a warm, sunlit living room",
    tone: "dark",
    src: "",
  },
  "HERO-POSTER": {
    id: "HERO-POSTER",
    kind: "image",
    width: 1920,
    height: 1080,
    note: "First frame of the hero video",
    alt: "A warm, sunlit living room",
    tone: "dark",
    src: "/media/hero-poster.png",
  },
  // Video ratio: full-screen hero slide (brief said 1600x1200).
  "HERO-IMAGE": {
    id: "HERO-IMAGE",
    kind: "image",
    width: 1920,
    height: 1080,
    note: "Living room with wood-framed windows, grey sofa, brass arc lamp",
    alt: "Living room with wood-framed windows, a grey sofa and a brass arc lamp",
    tone: "maroon",
    src: "/media/hero-image.png",
  },
  // Video ratio: landscape picture set into the heading (brief said 1200x1500).
  "ABOUT-01": {
    id: "ABOUT-01",
    kind: "image",
    width: 1200,
    height: 700,
    note: "Studio interior with the hanging Fifth Wall sign",
    alt: "A design studio table with fabric swatches and rolled drawings",
    src: "/media/about-01.png",
  },
  // Video ratio: slightly tall services picture (brief said 900x900).
  "SERVICE-01": {
    id: "SERVICE-01",
    kind: "image",
    width: 900,
    height: 1000,
    note: "Mustard armchair, floor lamp, framed art",
    alt: "A mustard armchair beside a floor lamp and framed art",
    tone: "light",
    src: "/media/service-01.png",
  },
  "SERVICE-02": {
    id: "SERVICE-02",
    kind: "image",
    width: 900,
    height: 1000,
    note: "Double-height living space with stairs",
    alt: "A double-height living space with stairs",
    tone: "maroon",
    src: "/media/service-02.png",
  },
  "SERVICE-03": {
    id: "SERVICE-03",
    kind: "image",
    width: 900,
    height: 1000,
    note: "Finished dining and living area, fully styled",
    alt: "A finished, fully styled dining and living area",
    tone: "light",
    src: "/media/service-03.png",
  },
  // Video ratio: 5:4 feature picture (brief said 1200x1500).
  "PHILOSOPHY-01": {
    id: "PHILOSOPHY-01",
    kind: "image",
    width: 1600,
    height: 1280,
    note: "Close-up of console, ceramic lamp and books",
    alt: "Close-up of a console with a ceramic lamp and books",
    src: "/media/philosophy-01.png",
  },
  // Video ratio: 16:9 row pictures (brief said 800x600).
  "PROCESS-01": {
    id: "PROCESS-01",
    kind: "image",
    width: 800,
    height: 450,
    note: "Client meeting",
    alt: "Hands choosing fabric swatches at a design meeting",
    src: "/media/process-01.png",
  },
  "PROCESS-02": {
    id: "PROCESS-02",
    kind: "image",
    width: 800,
    height: 450,
    note: "Floor plan sketch",
    alt: "A floor plan sketch",
    src: "/media/process-02.png",
  },
  "PROCESS-03": {
    id: "PROCESS-03",
    kind: "image",
    width: 800,
    height: 450,
    note: "Material board",
    alt: "A board of material samples",
    src: "/media/process-03.png",
  },
  "PROCESS-04": {
    id: "PROCESS-04",
    kind: "image",
    width: 800,
    height: 450,
    note: "Installed room",
    alt: "A finished bedroom with a built-in oak wardrobe",
    src: "/media/process-04.png",
  },
  "PROJECT-01": {
    id: "PROJECT-01",
    kind: "image",
    width: 1600,
    height: 1200,
    note: "Oak and neutral living room",
    spec: "Keep the subject central: it crops from full screen to a tall cell",
    alt: "Living room in oak and neutral tones",
    tone: "maroon",
    src: "/media/project-01.png",
  },
  // Video ratio: 7:8 (brief said 1200x1500).
  "PROJECT-02": {
    id: "PROJECT-02",
    kind: "image",
    width: 1200,
    height: 1372,
    note: "Low sofas, dark coffee table, warm lamp",
    alt: "Lounge with low sofas, a dark coffee table and a warm lamp",
    src: "/media/project-02.png",
  },
  // Video ratio: near-square large cell (brief said 1200x1500).
  "PROJECT-03": {
    id: "PROJECT-03",
    kind: "image",
    width: 1600,
    height: 1456,
    note: "Curved cream sofa, round tables, afternoon light",
    alt: "Curved cream sofa and round tables in afternoon light",
    src: "/media/project-03.png",
  },
  // Video ratio: 7:8 (brief said 1600x1200).
  "PROJECT-04": {
    id: "PROJECT-04",
    kind: "image",
    width: 1200,
    height: 1372,
    note: "Calm, organised workspace",
    alt: "A calm, organised workspace",
    src: "/media/project-04.png",
  },
  "MATERIAL-01": {
    id: "MATERIAL-01",
    kind: "image",
    width: 800,
    height: 800,
    note: "Oak grain texture",
    alt: "Oak grain",
    src: "/media/material-01.png",
  },
  "MATERIAL-02": {
    id: "MATERIAL-02",
    kind: "image",
    width: 800,
    height: 800,
    note: "Stone texture",
    alt: "Stone surface",
    src: "/media/material-02.png",
  },
  "MATERIAL-03": {
    id: "MATERIAL-03",
    kind: "image",
    width: 800,
    height: 800,
    note: "Linen texture",
    alt: "Linen weave",
    src: "/media/material-03.png",
  },
  "MATERIAL-04": {
    id: "MATERIAL-04",
    kind: "image",
    width: 800,
    height: 800,
    note: "Brass texture",
    alt: "Brass surface",
    src: "/media/material-04.png",
  },
  "STORE-01": {
    id: "STORE-01",
    kind: "image",
    width: 1000,
    height: 1250,
    note: "Tote bag",
    alt: "Tote bag",
    src: "/media/store-01.png",
  },
  "STORE-02": {
    id: "STORE-02",
    kind: "image",
    width: 1000,
    height: 1250,
    note: "Ceramic lamp",
    alt: "Ceramic lamp",
    src: "/media/store-02.png",
  },
  "STORE-03": {
    id: "STORE-03",
    kind: "image",
    width: 1000,
    height: 1250,
    note: "Decor object",
    alt: "Decor object",
    src: "/media/store-03.png",
  },
  "CONTACT-01": {
    id: "CONTACT-01",
    kind: "image",
    width: 1200,
    height: 900,
    note: "Design office with wooden slat wall",
    alt: "Design office with a wooden slat wall",
    src: "/media/contact-01.png",
  },
  // If src stays empty, app/opengraph-image.tsx draws the logo on an off-white grid.
  "OG-IMAGE": {
    id: "OG-IMAGE",
    kind: "image",
    width: 1200,
    height: 630,
    note: "Logo on off-white grid, for link previews",
    alt: "Fifth Wall Studio",
    src: "",
  },
} satisfies Record<string, MediaItem>;

export type MediaId = keyof typeof media;

export const getMedia = (id: MediaId): MediaItem => media[id];
