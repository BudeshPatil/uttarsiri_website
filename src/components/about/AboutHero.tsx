import Image from "next/image";
import { ABOUT_HEADLINE, ABOUT_HERO_IMAGE } from "@/constants/about";
import { SITE } from "@/constants/site";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { getPublicUrl } from "@/lib/utils";

export default function AboutHero() {
  return (
    <section className="brand-mesh relative min-h-[78dvh] overflow-hidden pt-28 text-navy">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 top-20 h-80 w-80 rounded-full bg-cyan/20 blur-3xl"
      />

      <Container className="relative grid min-h-[calc(78dvh-7rem)] items-center gap-12 py-16 lg:grid-cols-2">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue">About Innoventies</p>
          <p className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">{SITE.fullName}</p>
          <h1 className="mt-4 max-w-xl text-xl font-semibold leading-snug text-slate-700 sm:text-2xl">
            {ABOUT_HEADLINE}
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
            We turn ambitious product ideas into polished digital experiences — with strategy, design, and
            engineering working as one team.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/contact">Start a project</Button>
            <Button href="/services" variant="outline">
              Explore services
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] shadow-[0_30px_80px_-40px_rgba(15,23,42,0.45)]">
            <Image
              src={getPublicUrl(ABOUT_HERO_IMAGE)}
              alt={`${SITE.fullName} — modern technology studio`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
