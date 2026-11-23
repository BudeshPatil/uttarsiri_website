# Innoventies Blog Implementation Prompt

Continue work on the existing Innoventies website. Implement and maintain a functional editorial blog at `/blog` using the site’s existing visual identity and shared header/footer.

## Design and implementation requirements

- Preserve the Innoventies neutral editorial palette, typography, spacing, buttons, header, footer, and overall site design. Use the Pixtar blog only as a broad layout reference for an editorial hero, featured story, article grid, and clean image-led presentation. Do not copy its text, branding, code, or images.
- Build with the existing Next.js App Router, TypeScript, CSS Modules, and installed dependencies. Read the installed Next documentation and project instructions before changing routing conventions.
- Store posts in `src/content/blogs.ts` as structured data. Keep the listing and article detail page driven by the same source. Each post supports `id`, `slug`, `title`, `category`, `excerpt`, `content`, `featuredImage`, `publishedDate`, `readingTime`, and `altText`.
- The listing includes a hero, featured article, responsive grid, category filters, search over title/category/excerpt, result count, empty state with reset, and contact CTA.
- Article routes use one reusable page template, render structured introductions, sections, paragraphs, useful lists, conclusions, metadata, related articles, and a contact CTA. Invalid slugs should return a not-found page.
- Use local assets from `public/images` where suitable. Never imply that reference-site images or work belong to Innoventies. Do not add external services or packages for a static sample blog.
- Keep category controls keyboard-accessible, use semantic headings and descriptive image alt text, and add page metadata.
- Main navigation and footer point to `/blog`. Preserve `/blogs` URLs with redirects if needed.

## Current starter posts

The data currently contains six original articles:

1. Why Every Business Needs a Professional Website — `why-every-business-needs-a-professional-website` — Website Development
2. UI/UX Design Principles for Better User Experiences — `ui-ux-design-principles` — UI/UX Design
3. How to Plan a Successful eCommerce Website — `planning-a-successful-ecommerce-website` — eCommerce
4. Responsive Web Design: A Complete Beginner's Guide — `responsive-web-design-guide` — Website Development
5. Website Performance: Why Speed Matters — `why-website-speed-matters` — Web Performance
6. Building a Strong Digital Presence for Your Business — `building-a-strong-digital-presence` — Digital Strategy

Write original content. Do not invent statistics, testimonials, customer projects, achievements, or unsupported claims.

## Adding an article

Add one `BlogPost` object to `BLOG_POSTS` in `src/content/blogs.ts`, including a unique slug, category, excerpt, structured content, a valid local image path, publication date, read time, and useful alt text. Listing cards, filters, related content, SEO metadata, and static article params are generated from that collection.

## Before finishing changes

Inspect the current implementation and avoid changing unrelated pages. Run the requested project checks, resolve issues, and verify the listing and each article URL. Summarize changed files and any remaining limitations.
