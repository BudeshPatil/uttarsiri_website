const DIGITAL_WORK_TERMS =
  /website|web development|web design|e-?commerce|ui\s*\/\s*ux|branding|brand identity|web application|digital product|digital experience|mobile app|software|product engineering|product design/i;

/** The backend also holds older non-digital projects; only digital work belongs on this site. */
export function isDigitalProject(project: { title: string; category?: string; short_description?: string }) {
  return DIGITAL_WORK_TERMS.test([project.title, project.category, project.short_description].filter(Boolean).join(" "));
}

export type ConceptTheme = "website" | "commerce" | "restaurant" | "portfolio" | "application" | "branding";

export interface ConceptProject {
  id: string;
  title: string;
  category: string;
  description: string;
  goal: string;
  deliverables: string[];
  artworkLabel: string;
  artworkHeading: string;
  theme: ConceptTheme;
}

export const CONCEPT_PROJECTS: ConceptProject[] = [
  {
    id: "business-website-concept",
    title: "Business website concept",
    category: "Website Development",
    description:
      "A polished service website that explains a business clearly and helps every visitor find their next step.",
    goal: "Turn first-time visitors into enquiries.",
    deliverables: ["Responsive design", "Service pages", "Enquiry flow", "SEO foundations"],
    artworkLabel: "A clearer first impression",
    artworkHeading: "Made for what\ncomes next.",
    theme: "website",
  },
  {
    id: "ecommerce-concept",
    title: "E-commerce experience concept",
    category: "E-commerce",
    description:
      "An online store focused on considered product discovery and a straightforward path to checkout.",
    goal: "Make browsing feel easy and checkout feel effortless.",
    deliverables: ["Product catalogue", "Cart & checkout", "Payment integration", "Mobile shopping"],
    artworkLabel: "Considered commerce",
    artworkHeading: "Find your\neveryday.",
    theme: "commerce",
  },
  {
    id: "restaurant-website-concept",
    title: "Restaurant website concept",
    category: "Website Development",
    description:
      "A restaurant website bringing menu details, location information, and reservations together in one place.",
    goal: "Help hungry guests decide, find you, and book.",
    deliverables: ["Digital menu", "Reservations", "Location & hours", "Photo-led layout"],
    artworkLabel: "A welcoming digital table",
    artworkHeading: "Good food.\nGood company.",
    theme: "restaurant",
  },
  {
    id: "creative-portfolio-concept",
    title: "Creative portfolio concept",
    category: "UI/UX Design",
    description:
      "A portfolio that gives creative work room to stand out through a simple, easy-to-navigate experience.",
    goal: "Let the work speak first, with nothing in the way.",
    deliverables: ["Information architecture", "Gallery layouts", "Prototype", "Interface design"],
    artworkLabel: "Work in focus",
    artworkHeading: "A place for\nnew ideas.",
    theme: "portfolio",
  },
  {
    id: "business-application-concept",
    title: "Business application concept",
    category: "Web Applications",
    description:
      "A workflow application that brings everyday tasks and useful information into one clear workspace.",
    goal: "Replace scattered spreadsheets with one calm workspace.",
    deliverables: ["Admin dashboard", "Role-based access", "Workflow automation", "API integrations"],
    artworkLabel: "A calmer workflow",
    artworkHeading: "Make room\nto focus.",
    theme: "application",
  },
  {
    id: "brand-identity-concept",
    title: "Brand identity concept",
    category: "Branding",
    description:
      "A visual identity showing how a consistent voice, typography, and colour come together across touchpoints.",
    goal: "Build a brand people recognise at a glance.",
    deliverables: ["Logo system", "Colour & typography", "Brand guidelines", "Social templates"],
    artworkLabel: "A distinct point of view",
    artworkHeading: "Recognizable\nby design.",
    theme: "branding",
  },
];
