import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { getPublicUrl } from "@/lib/utils";

interface BuildTogetherSectionProps {
  backgroundImage?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export default function BuildTogetherSection({
  backgroundImage = "/images/iv-14.jpg",
  primaryHref = "/contact",
  primaryLabel = "Start a project",
  secondaryHref = "/services",
  secondaryLabel = "Explore services",
}: BuildTogetherSectionProps) {
  return (
    <section className="relative overflow-hidden py-24">
      <Image
        src={getPublicUrl(backgroundImage)}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
        aria-hidden
      />
      <div className="absolute inset-0 bg-navy/85" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 top-10 h-64 w-64 rounded-full bg-cyan/20 blur-3xl"
      />
      <Container className="relative text-center text-white">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky">Let&apos;s build</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to give your idea the technology it deserves?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Tell us what you&apos;re building. We&apos;ll help shape the product, design the experience, and
            engineer a foundation you can grow on.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href={primaryHref} variant="primary">
              {primaryLabel}
            </Button>
            <Button href={secondaryHref} variant="secondary">
              {secondaryLabel}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
