export const ABOUT_IMAGES = [
  "/images/iv-03.jpg",
  "/images/iv-04.jpg",
  "/images/iv-06.jpg",
  "/images/iv-07.jpg",
  "/images/iv-09.jpg",
  "/images/iv-11.jpg",
  "/images/iv-13.jpg",
  "/images/iv-15.jpg",
] as const;

export const ABOUT_GALLERY_IMAGES = [
  "/images/iv-16.jpg",
  "/images/iv-17.jpg",
  "/images/iv-18.jpg",
  "/images/iv-19.jpg",
  "/images/iv-20.jpg",
  "/images/iv-21.jpg",
] as const;

export const ABOUT_VISION_IMAGES = ["/images/iv-10.jpg", "/images/iv-22.jpg"] as const;

export const ABOUT_HERO_IMAGE = "/images/iv-02.jpg";

export const ABOUT_STORY_IMAGES = ABOUT_GALLERY_IMAGES.slice(0, 5);

export const ABOUT_HEADLINE = "Ideas deserve great technology.";

export const ABOUT_INTRO = [
  "Innoventies is a Bengaluru-based technology studio that designs and engineers digital products for ambitious teams.",
  "We combine product strategy, experience design, and software engineering so ideas become high-quality products people trust and enjoy using.",
] as const;

export const ABOUT_EXPERIENCE_STATS = [
  { value: "10+", label: "Years building" },
  { value: "120+", label: "Products shipped" },
] as const;

export const ABOUT_EDUCATION = [
  {
    year: "Strategy",
    title: "Product discovery",
    description: "Workshops, research, and roadmaps that create clarity before build.",
  },
  {
    year: "Design",
    title: "Experience systems",
    description: "Interfaces and interaction patterns that feel simple and intentional.",
  },
  {
    year: "Build",
    title: "Modern engineering",
    description: "Web, mobile, APIs, cloud, and AI features with durable foundations.",
  },
] as const;

export const ABOUT_VALUES = [
  {
    title: "Clarity first",
    description: "We make decisions visible — so stakeholders always know what’s next.",
  },
  {
    title: "Craft over clutter",
    description: "Fewer, better features shipped with care beat rushed complexity.",
  },
  {
    title: "Human technology",
    description: "Products should feel approachable, accessible, and useful every day.",
  },
  {
    title: "Long-term partnership",
    description: "We build systems that can grow with your team and market.",
  },
] as const;
