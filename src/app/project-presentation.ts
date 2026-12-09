/** Supporting source screens, the Groove hero, and next-project handoffs. */
export interface ProjectPresentation {
  hero: string;
  gallery: string[];
  outcome: string;
  next: string;
}

export const projectPresentation: Record<string, ProjectPresentation> = {
  inkfire: {
    hero: "/projects/inkfire/personalization-editor.png",
    gallery: [
      "/projects/inkfire/template-workspace.png",
      "/projects/inkfire/paired-garment-workflow.png",
      "/projects/inkfire/order-management.png",
    ],
    outcome: "A workspace from design to production.",
    next: "pga",
  },
  pga: {
    hero: "/projects/pga-4.png",
    gallery: ["/projects/pga.png"],
    outcome: "One place to book the next lesson.",
    next: "groove-motive",
  },
  "groove-motive": {
    hero: "/projects/groove-motive/hero-2026.jpg",
    gallery: [
      "/projects/groove-motive/gallery-controls-2026.jpg",
      "/projects/groove-motive/releases-2026.jpg",
      "/projects/groove-motive/events-2026.jpg",
      "/projects/groove-motive/videos-2026.jpg",
    ],
    outcome: "A home for the label’s whole world.",
    next: "asics",
  },
  asics: {
    hero: "/projects/asics-2.png",
    gallery: ["/projects/asics-1.png", "/projects/asics.png"],
    outcome: "A shared foundation for regional work.",
    next: "ugg",
  },
  ugg: {
    hero: "/projects/ugg.png",
    gallery: ["/projects/ugg-1.png"],
    outcome: "Shared features across a family of brands.",
    next: "prana",
  },
  prana: {
    hero: "/projects/prana-2.png",
    gallery: ["/projects/prana.png", "/projects/prana-3.png"],
    outcome: "A platform the brand could keep building on.",
    next: "disney",
  },
  disney: {
    hero: "/projects/disney-3.png",
    gallery: [
      "/projects/disney-1.png",
      "/projects/disney-4.png",
      "/projects/disney-2.png",
    ],
    outcome: "A connected storefront and payment experience.",
    next: "there-is-a-light",
  },
  "there-is-a-light": {
    hero: "/projects/there-is-a-light/hero.jpg",
    gallery: [
      "/projects/there-is-a-light/grant-process.jpg",
      "/projects/there-is-a-light/scholar-archive.jpg",
      "/projects/there-is-a-light/impact-feature.jpg",
      "/projects/there-is-a-light/mission.jpg",
    ],
    outcome: "A mission with the tools to support it.",
    next: "sackcloth",
  },
  sackcloth: {
    hero: "/projects/sackcloth.png",
    gallery: ["/projects/sackcloth-3.png", "/projects/sackcloth-2.png"],
    outcome: "Room for the product and its purpose.",
    next: "inkfire",
  },
};
