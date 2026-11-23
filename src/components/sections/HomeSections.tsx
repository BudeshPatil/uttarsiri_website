"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Boxes,
  Cloud,
  Code2,
  Cpu,
  LayoutTemplate,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import type { Banner, Project, Service, SiteStat, Testimonial, Faq } from "@/types";
import {
  CAPABILITIES,
  DEFAULT_SERVICES,
  FAQS,
  PROCESS_STEPS,
  SERVICE_FALLBACK_DESCRIPTIONS,
  SITE,
  STATS,
  WHY_CHOOSE_US,
} from "@/constants/site";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Reveal, { fadeUpItem, staggerContainer } from "@/components/ui/Reveal";
import InquiryForm from "@/components/forms/InquiryForm";
import TestimonialSlider from "@/components/sections/TestimonialSlider";
import PortfolioGallery from "@/components/portfolio/PortfolioGallery";
import { getMediaUrl, getPublicUrl } from "@/lib/utils";

const IMG_ZOOM =
  "object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-105";

const SERVICE_ICONS: LucideIcon[] = [Code2, LayoutTemplate, Smartphone, Sparkles, Cloud, Cpu, Boxes, Code2];

const HERO_FLOATS = [
  { label: "Product design", detail: "Research → UI systems", top: "12%", left: "-6%" },
  { label: "Engineering", detail: "Web · Mobile · APIs", top: "58%", right: "-4%" },
  { label: "Cloud & AI", detail: "Reliable at scale", bottom: "8%", left: "8%" },
];

function slugify(text: string) {
  return text.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

export function HeroSection({ banners }: { banners: Banner[] }) {
  // Prefer a composed brand hero; banners remain available for CMS storytelling later.
  void banners;

  return (
    <section className="brand-mesh relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pb-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-sky/50 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 top-10 h-80 w-80 rounded-full bg-cyan/20 blur-3xl"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal y={24}>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue">Innoventies</p>
            <h1 className="mt-5 max-w-xl text-4xl font-bold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-6xl">
              Ideas deserve
              <span className="mt-1 block bg-linear-to-r from-blue to-cyan bg-clip-text text-transparent">
                great technology.
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-600">
              We design and engineer digital products that feel clear, fast, and human — for teams who care about
              craft as much as outcomes.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="/contact">Start a project</Button>
              <Button href="/portfolio" variant="outline">
                View our work
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan" /> Product engineering
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-blue" /> Design systems
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-navy" /> Cloud & AI
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="relative mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none">
            <div className="group relative aspect-[4/5] overflow-hidden rounded-[24px] shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] sm:aspect-[5/6]">
              <Image
                src={getPublicUrl("/images/iv-01.jpg")}
                alt="Technology craftsmanship at Innoventies"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className={IMG_ZOOM}
              />
              <div className="absolute inset-0 bg-linear-to-t from-navy/45 via-transparent to-transparent" />
            </div>

            {HERO_FLOATS.map((card, index) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + index * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute hidden rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-xl shadow-navy/10 backdrop-blur-md sm:block"
                style={{
                  top: card.top,
                  left: card.left,
                  right: card.right,
                  bottom: card.bottom,
                }}
              >
                <p className="text-sm font-semibold text-navy">{card.label}</p>
                <p className="mt-0.5 text-xs text-slate-500">{card.detail}</p>
              </motion.div>
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function IntroSection({ stats }: { stats?: SiteStat[] }) {
  const items = stats?.length ? stats : STATS;

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Who we are"
              title="A technology studio that builds with intention"
              description="Innoventies partners with founders and product teams to turn ambitious ideas into polished digital products."
              className="mb-6"
            />
            <p className="leading-relaxed text-slate-600">
              From early prototypes to production systems, we blend product strategy, experience design, and
              engineering into one continuous delivery rhythm — so quality never gets lost between handoffs.
            </p>
            <Button href="/about" variant="outline" className="mt-8">
              About Innoventies
            </Button>
          </Reveal>

          <Reveal delay={0.1} className="relative lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-12 sm:grid-rows-2">
              <div className="group relative aspect-[16/11] overflow-hidden rounded-[24px] sm:col-span-7 sm:row-span-2 sm:aspect-auto sm:min-h-[420px]">
                <Image
                  src={getPublicUrl("/images/iv-02.jpg")}
                  alt="Focused product workspace"
                  fill
                  sizes="(max-width: 640px) 100vw, 40vw"
                  className={IMG_ZOOM}
                />
              </div>
              <div className="group relative aspect-[4/3] overflow-hidden rounded-[24px] sm:col-span-5 sm:aspect-auto">
                <Image
                  src={getPublicUrl("/images/iv-05.jpg")}
                  alt="Hands-on engineering"
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className={IMG_ZOOM}
                />
              </div>
              <div className="rounded-[24px] border border-slate-200 bg-surface p-6 sm:col-span-5">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue">Built for clarity</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Clean interfaces. Solid foundations. Delivery you can trust.
                </p>
              </div>
            </div>

            {items.length > 0 && (
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {items.slice(0, 4).map((stat) => (
                  <motion.div
                    key={stat.label}
                    variants={fadeUpItem}
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-5 text-center shadow-sm shadow-slate-900/5"
                  >
                    <p className="text-2xl font-bold text-blue">{stat.value}</p>
                    <p className="mt-1 text-xs text-slate-500">{stat.label}</p>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function CapabilitiesSection() {
  return (
    <section className="brand-mesh-dark relative overflow-hidden py-20 text-white sm:py-28">
      <Container className="relative">
        <Reveal>
          <SectionHeading
            eyebrow="Capabilities"
            title="Everything needed to ship great digital products"
            description="Strategy, design, engineering, and infrastructure — assembled as one team around your roadmap."
            className="mb-14 [&_h2]:text-white [&_p]:text-slate-300"
          />
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {CAPABILITIES.map((item, index) => (
            <motion.div
              key={item.title}
              variants={fadeUpItem}
              className="group rounded-[20px] border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition hover:border-cyan/40 hover:bg-white/10"
            >
              <span className="text-xs font-semibold tracking-[0.18em] text-cyan">0{index + 1}</span>
              <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

export function ServicesSection({ services }: { services: Service[] }) {
  const displayServices =
    services.length > 0
      ? services.slice(0, 6)
      : DEFAULT_SERVICES.slice(0, 6).map((title) => {
          const slug = slugify(title);
          return {
            service_id: slug,
            title,
            slug,
            short_description:
              SERVICE_FALLBACK_DESCRIPTIONS[slug] ||
              `Professional ${title.toLowerCase()} tailored to your product goals.`,
          };
        });

  return (
    <section className="bg-surface py-20 sm:py-28">
      <Container>
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Services"
              title="How we help teams build"
              description="Modular capabilities you can engage as a full product partnership or as focused delivery support."
              className="mb-0"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Button href="/services" variant="outline">
              Explore all services
            </Button>
          </Reveal>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {displayServices.map((service, index) => {
            const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
            const image =
              (service as Service).banner_image
                ? getMediaUrl((service as Service).banner_image!)
                : getPublicUrl(`/images/iv-${String((index % 8) + 3).padStart(2, "0")}.jpg`);

            return (
              <motion.div key={service.service_id} variants={fadeUpItem}>
                <Link
                  href={`/services/${service.slug}`}
                  className={`group flex h-full flex-col overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-sm shadow-slate-900/5 transition duration-300 hover:-translate-y-1 hover:border-blue/30 hover:shadow-xl hover:shadow-blue/10 ${
                    index === 0 ? "md:col-span-2 xl:col-span-1 xl:row-span-1" : ""
                  }`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <Image
                      src={image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={IMG_ZOOM}
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-navy/50 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/95 text-blue shadow-md">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-semibold text-navy transition-colors group-hover:text-blue">
                      {service.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                      {service.short_description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue">
                      Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}

export function WhyChooseUsSection() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative">
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[24px]">
                <Image
                  src={getPublicUrl("/images/iv-08.jpg")}
                  alt="Collaborative product development"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className={IMG_ZOOM}
                />
              </div>
              <div className="absolute -bottom-6 -right-4 hidden max-w-[220px] rounded-[20px] border border-slate-200 bg-white p-5 shadow-xl shadow-navy/10 sm:block lg:-right-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan">Partnership</p>
                <p className="mt-2 text-sm font-medium text-navy">Transparent delivery. Measurable progress.</p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="Why Innoventies"
                title="Technology that respects the idea behind it"
                description="We care about the product story as much as the stack — so what we ship feels intentional, not generic."
                className="mb-8"
              />
            </Reveal>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="grid gap-4 sm:grid-cols-2"
            >
              {WHY_CHOOSE_US.map((item) => (
                <motion.div
                  key={item.title}
                  variants={fadeUpItem}
                  className="rounded-[20px] border border-slate-200 bg-white p-5"
                >
                  <div className="mb-4 h-1 w-10 rounded-full bg-linear-to-r from-blue to-cyan" />
                  <h3 className="font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="border-y border-slate-200 bg-surface py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Process"
            title="A calm path from idea to launch"
            description="Four focused stages. Clear decisions. Continuous demos. No mystery milestones."
          />
        </Reveal>

        <motion.ol
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-6 md:grid-cols-2 xl:grid-cols-4"
        >
          {PROCESS_STEPS.map((step) => (
            <motion.li
              key={step.step}
              variants={fadeUpItem}
              className="relative rounded-[20px] border border-slate-200 bg-white p-6"
            >
              <span className="text-3xl font-bold text-sky">{step.step}</span>
              <h3 className="mt-4 text-lg font-semibold text-navy">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{step.description}</p>
            </motion.li>
          ))}
        </motion.ol>
      </Container>
    </section>
  );
}

export function PortfolioSection({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return (
      <section className="brand-mesh-dark relative overflow-hidden py-20 text-white sm:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="Selected work"
                title="Products with presence"
                description="We build digital experiences that feel premium in the details — and practical in day-to-day use."
                className="mb-8 [&_h2]:text-white [&_p]:text-slate-300"
              />
              <Button href="/contact" variant="secondary">
                Discuss your product
              </Button>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="group relative aspect-[4/3] overflow-hidden rounded-[24px]">
                <Image
                  src={getPublicUrl("/images/iv-10.jpg")}
                  alt="Featured digital product atmosphere"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={IMG_ZOOM}
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="brand-mesh-dark relative overflow-hidden py-20 text-white sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="Featured projects"
            description="A look at products and platforms we’ve helped design, build, and launch."
            className="[&_h2]:text-white [&_p]:text-slate-300"
          />
        </Reveal>
        <PortfolioGallery projects={projects.slice(0, 6)} variant="dark" limit={6} />
        <div className="mt-10 text-center">
          <Button href="/portfolio" variant="secondary">
            View full portfolio
          </Button>
        </div>
      </Container>
    </section>
  );
}

export function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) return null;

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Clients"
            title="Teams we build with"
            description="Feedback from founders and product leaders who trusted Innoventies with their roadmap."
          />
        </Reveal>
        <Reveal delay={0.1} className="mt-4">
          <TestimonialSlider testimonials={testimonials} />
        </Reveal>
      </Container>
    </section>
  );
}

export function FAQSection({ faqs }: { faqs?: Faq[] }) {
  const items = faqs?.length ? faqs : FAQS;

  return (
    <section className="bg-surface py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="FAQs"
            title="Questions, answered clearly"
            description="A few things teams usually want to know before we start."
          />
        </Reveal>
        <Reveal delay={0.1} className="mx-auto max-w-3xl divide-y divide-slate-200 rounded-[20px] border border-slate-200 bg-white">
          {items.map((faq) => (
            <details key={faq.question} className="group p-6">
              <summary className="cursor-pointer list-none font-semibold text-navy marker:hidden">
                {faq.question}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}

export function ContactCTASection() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="relative grid overflow-hidden rounded-[24px] lg:grid-cols-2">
            <div className="relative min-h-[320px] p-8 text-white sm:p-12 lg:min-h-[480px]">
              <Image
                src={getPublicUrl("/images/iv-12.jpg")}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                aria-hidden
              />
              <div className="absolute inset-0 bg-linear-to-br from-navy/95 via-navy/80 to-blue/70" />
              <div className="relative flex h-full flex-col justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky">Let&apos;s build</p>
                  <h2 className="mt-4 max-w-md text-3xl font-bold tracking-tight sm:text-4xl">
                    Ready to turn your idea into a product people love?
                  </h2>
                  <p className="mt-4 max-w-md text-slate-200">
                    Share a short brief. We&apos;ll respond within one business day with next steps.
                  </p>
                </div>
                <div className="mt-10 space-y-2 text-sm text-slate-200">
                  <p>{SITE.email}</p>
                  <p>{SITE.phone}</p>
                </div>
              </div>
            </div>

            <div className="border border-slate-200 border-t-0 bg-white p-8 sm:p-10 lg:border-t lg:border-l-0">
              <InquiryForm buttonVariant="primary" />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
