import type { MediaId } from "./media";

/** All site copy. Lines marked "added" were not in the brief and need approval. */
export const site = {
  name: "Fifth Wall Studio",
  /** Used for link previews when not on Vercel, which supplies its own address. */
  url: "https://fifthwallstudio.com",
  title: "Fifth Wall Studio | Interior design studio",
  description:
    "Fifth Wall Studio is an interior design studio shaping thoughtful spaces through a considered balance of form, function, material and light.",
  /** Set to "/logo.svg" after adding public/logo.svg (about 240x150). */
  logoSrc: "",

  nav: {
    left: [
      { label: "Home", href: "/" },
      { label: "About", href: "/#about" },
      { label: "Projects", href: "/projects" },
    ],
    right: [
      { label: "Contact", href: "/#contact" },
      { label: "Store", href: "/#store" },
      { label: "Reviews", href: "/#reviews" },
    ],
  },
  cta: { label: "Start a Project", href: "/#contact" },

  hero: {
    words: ["Fifth", "Wall", "Interior", "Studio"], // added
    text: "We believe an interior should do more than look good. It should reflect the people who inhabit it and respond to its surroundings.",
    slides: [
      { headline: "A Room Is More Than Four Walls.", media: "HERO-VIDEO" },
      { headline: "Form Follows Feeling.", media: "HERO-IMAGE" }, // reused line
      { headline: "Every Detail Has A Purpose.", media: "PHILOSOPHY-01" }, // reused line
    ] as { headline: string; media: MediaId }[],
  },

  about: {
    heading: "Thoughtful by design. Timeless by nature.",
    label: "Interior design studio", // added
    text: "Fifth Wall Studio is an interior design studio shaping thoughtful spaces through a considered balance of form, function, material and light. With an eye for detail and a belief in purposeful design, we create interiors that feel timeless, personal and meaningful.",
    link: { label: "See what we do", href: "/#services" }, // added
  },

  projects: {
    heading: "Selected spaces.",
    link: { label: "All projects", href: "/projects" }, // added
    pageText: "Four rooms, each shaped around the people who use it.", // added
    ctaText: "Your space could be next.", // added
  },

  services: {
    heading: "Beyond Four Walls.",
    link: { label: "See how we work", href: "/#process" }, // added
    items: [
      {
        title: "Interior Design",
        text: "Concepts, materials, furniture and lighting brought together into one clear point of view.",
        media: "SERVICE-01",
      },
      {
        title: "Spatial Planning",
        text: "Layouts that make every square foot work for the way you live and move.",
        media: "SERVICE-02",
      },
      {
        title: "Turnkey Solutions",
        text: "One team from first sketch to final handover, so you can simply walk in.",
        media: "SERVICE-03",
      },
    ] as { title: string; text: string; media: MediaId }[],
  },

  reviews: {
    heading: "In our clients' words.",
    empty: "Client review coming soon",
    count: 3,
  },

  philosophy: {
    heading: "Every Detail Has A Purpose.",
    text: "Good design is found in the details: the warmth of a material, the rhythm of a space, the way natural light settles into a room.",
  },

  process: {
    heading: "From first conversation to final detail.",
    steps: [
      { number: "01", title: "Listen", text: "We learn how you live, work and want to feel.", media: "PROCESS-01" },
      { number: "02", title: "Plan", text: "We shape the layout and the flow.", media: "PROCESS-02" },
      { number: "03", title: "Design", text: "We develop concepts, materials, finishes and light.", media: "PROCESS-03" },
      { number: "04", title: "Deliver", text: "We build, install and style, then hand over.", media: "PROCESS-04" },
    ] as { number: string; title: string; text: string; media: MediaId }[],
  },

  materials: {
    heading: "Materials we love.",
    items: [
      { title: "Oak", media: "MATERIAL-01" },
      { title: "Stone", media: "MATERIAL-02" },
      { title: "Linen", media: "MATERIAL-03" },
      { title: "Brass", media: "MATERIAL-04" },
    ] as { title: string; media: MediaId }[],
  },

  statement: {
    lead: "Form Follows",
    highlight: "Feeling.",
    text: "Interior design & spatial thinking.",
  },

  store: {
    heading: "The studio store.",
    text: "Objects chosen with the same care as our interiors. Opening soon.",
    items: ["STORE-01", "STORE-02", "STORE-03"] as MediaId[],
  },

  contact: {
    heading: "Let's shape your space.",
    text: "Tell us about your room, your home or your workplace.",
    projectTypes: ["Interior Design", "Spatial Planning", "Turnkey"],
    submit: "Send Enquiry",
    /** Shown after a valid submit until sending is connected. Added. */
    notConnected:
      "Your details look right, but this form can't send yet. Please email or call us instead:",
    // TODO: placeholders until the studio confirms them.
    phone: "+91 98765 43210",
    email: "hello@fifthwallstudio.com",
    address: ["12, Design District", "Mumbai, Maharashtra 400001"],
  },

  notFound: {
    title: "Page not found.", // added
    text: "This page may have moved, or the link may be wrong.", // added
    link: { label: "Back to home", href: "/" }, // added
  },

  footer: {
    line: "Design in progress. Please knock.",
    /** TODO: add the full Instagram URL. The link stays hidden while this is empty. */
    instagram: "",
    copyright: "© 2026 Fifth Wall Studio",
  },
};
