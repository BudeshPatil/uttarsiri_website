"use client";

import GallerySlider from "@/components/ui/GallerySlider";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

interface AboutGallerySectionProps {
  images: string[];
}

export default function AboutGallerySection({ images }: AboutGallerySectionProps) {
  return (
    <section className="brand-mesh-dark py-20 text-white">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Studio"
            title="Moments from how we work"
            description="A glimpse into the craft, collaboration, and environments behind our products."
            className="[&>p:first-child]:text-cyan [&_h2]:text-white [&_p]:text-slate-400"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <GallerySlider
            images={images}
            title="Innoventies"
            showHeading={false}
            theme="dark"
            className="mt-10 min-w-0"
          />
        </Reveal>
      </Container>
    </section>
  );
}
