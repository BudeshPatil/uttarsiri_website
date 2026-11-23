import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Check, ChevronRight } from "lucide-react";
import { getPublicServiceBySlug, getPublicServices } from "@/services/public.service";
import { SITE } from "@/constants/site";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import InquiryForm from "@/components/forms/InquiryForm";
import ServiceGallerySlider from "@/components/services/ServiceGallerySlider";
import ServiceCard from "@/components/services/ServiceCard";
import BuildTogetherSection from "@/components/sections/BuildTogetherSection";
import { getServiceImages } from "@/lib/service-visuals";
import { pageMetadata } from "@/lib/seo";
import { getMediaUrl } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await getPublicServiceBySlug(slug);
  if (!service) return { title: "Service Not Found", robots: { index: false } };

  return pageMetadata({
    ...(service.meta_title ? { absoluteTitle: service.meta_title } : { title: service.title }),
    description: service.meta_description || service.short_description,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const [service, allServices] = await Promise.all([
    getPublicServiceBySlug(slug),
    getPublicServices({ limit: "50" }),
  ]);
  if (!service) notFound();

  const visual = getServiceImages(service, 0);
  const Icon = visual.icon;
  const heroImage = service.banner_image
    ? getMediaUrl(service.banner_image)
    : visual.primary;

  const relatedServices = allServices
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  const overviewParagraphs = service.overview
    ? service.overview
        .split(/\n+/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean)
    : [];

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[68dvh] overflow-hidden bg-stone-950 text-white">
        <Image
          src={heroImage}
          alt={service.title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-r from-stone-950/95 via-stone-950/80 to-stone-950/40" />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
        />

        <Container className="relative flex min-h-[68dvh] items-center py-24">
          <div className="max-w-3xl">
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-stone-400">
              <Link href="/services" className="transition hover:text-primary">
                Services
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-stone-200">{service.title}</span>
            </nav>

            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
              {service.category || "Coaching Service"}
            </p>

            <div className="mt-5 inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-stone-900">
                <Icon className="h-5 w-5" />
              </span>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-stone-300">
                {SITE.name}
              </p>
            </div>

            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {service.title}
            </h1>

            {service.short_description && (
              <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-300 sm:text-lg">
                {service.short_description}
              </p>
            )}

            <div className="mt-9 flex flex-wrap gap-4">
              <Button href="#inquire" variant="secondary">
                Inquire About This Service
              </Button>
              <Button href="/services" variant="secondary">
                All Services
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Content */}
      <section className="relative overflow-hidden py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 top-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 bottom-20 h-80 w-80 rounded-full bg-stone-200/70 blur-3xl"
        />

        <Container className="relative">
          <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="min-w-0 space-y-16">
              {overviewParagraphs.length > 0 && (
                <Reveal>
                  <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-600">
                    Overview
                  </p>
                  <h2 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                    What this coaching is about
                  </h2>
                  <div className="mt-6 space-y-4 leading-relaxed text-stone-600">
                    {overviewParagraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                    ))}
                  </div>
                </Reveal>
              )}

              {service.features && service.features.length > 0 && (
                <Reveal>
                  <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-600">
                    Features
                  </p>
                  <h2 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                    What you can expect
                  </h2>
                  <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                    {service.features.map((feature, index) => (
                      <li
                        key={feature}
                        className="group flex gap-4 rounded-[1.25rem] border border-stone-200/90 bg-stone-50 p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/35 hover:bg-white hover:shadow-lg"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-sm font-bold text-stone-800 transition group-hover:bg-primary">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="pt-2 text-sm leading-relaxed text-stone-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}

              {service.gallery && service.gallery.length > 0 && (
                <Reveal>
                  <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-600">
                    Gallery
                  </p>
                  <h2 className="mb-8 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                    Moments from this work
                  </h2>
                  <ServiceGallerySlider images={service.gallery} title={service.title} />
                </Reveal>
              )}

              {service.benefits && service.benefits.length > 0 && (
                <Reveal>
                  <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-600">
                    Benefits
                  </p>
                  <h2 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                    How this supports your growth
                  </h2>
                  <ul className="mt-8 space-y-3">
                    {service.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-4 rounded-[1.25rem] border border-stone-200/90 bg-white p-5 transition duration-300 hover:border-primary/35 hover:shadow-md"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-stone-900">
                          <Check className="h-4 w-4" strokeWidth={2.5} />
                        </span>
                        <span className="leading-relaxed text-stone-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}

              {service.process_steps && service.process_steps.length > 0 && (
                <Reveal>
                  <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-600">
                    Process
                  </p>
                  <h2 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                    How we work together
                  </h2>
                  <ol className="relative mt-8 space-y-4 border-l border-stone-200 pl-6">
                    {service.process_steps.map((step, index) => (
                      <li key={`${step.title}-${index}`} className="relative">
                        <span className="absolute -left-[1.9rem] top-5 h-3 w-3 rounded-full border-2 border-primary bg-white" />
                        <div className="rounded-[1.25rem] border border-stone-200/90 bg-stone-50 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-white hover:shadow-lg sm:p-6">
                          <div className="flex items-start gap-4">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/20 text-sm font-bold text-stone-800">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <div>
                              <h3 className="text-lg font-semibold text-stone-900">{step.title}</h3>
                              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                                {step.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ol>
                </Reveal>
              )}

              {service.faqs && service.faqs.length > 0 && (
                <Reveal>
                  <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-600">
                    FAQs
                  </p>
                  <h2 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                    Common questions
                  </h2>
                  <div className="mt-8 space-y-3">
                    {service.faqs.map((faq, index) => (
                      <details
                        key={faq.question}
                        className="group overflow-hidden rounded-[1.25rem] border border-stone-200/90 bg-white transition duration-300 open:border-primary/40 open:shadow-lg open:shadow-stone-900/5"
                      >
                        <summary className="flex cursor-pointer list-none items-start gap-4 p-5 marker:hidden sm:p-6 [&::-webkit-details-marker]:hidden after:!content-none">
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-sm font-bold text-stone-800 transition group-open:bg-primary">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="flex-1 pt-1 font-semibold text-stone-900">
                            {faq.question}
                          </span>
                          <span
                            aria-hidden
                            className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-stone-200 text-lg leading-none text-stone-500 transition group-open:rotate-45 group-open:border-primary group-open:bg-primary group-open:text-stone-900"
                          >
                            +
                          </span>
                        </summary>
                        <p className="border-t border-stone-100 px-5 pb-5 pl-[4.25rem] text-sm leading-relaxed text-stone-600 sm:px-6 sm:pb-6 sm:pl-[4.75rem]">
                          {faq.answer}
                        </p>
                      </details>
                    ))}
                  </div>
                </Reveal>
              )}
            </div>

            {/* Sidebar */}
            <div id="inquire" className="lg:sticky lg:top-28">
              <Reveal delay={0.1}>
                <div className="overflow-hidden rounded-[1.75rem] border border-stone-200/90 bg-stone-50 shadow-sm">
                  <div className="border-b border-stone-200/80 bg-stone-950 px-6 py-6 text-white sm:px-7">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                      Get Started
                    </p>
                    <h3 className="mt-2 text-2xl font-bold tracking-tight">
                      Inquire about {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-300">
                      Share your goals and I will follow up with next steps for a personalized consultation.
                    </p>
                  </div>
                  <div className="p-6 sm:p-7">
                    <InquiryForm serviceInterest={service.title} compact />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Related */}
      {relatedServices.length > 0 && (
        <section className="relative overflow-hidden bg-stone-50 py-24">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-px w-[min(80%,48rem)] -translate-x-1/2 bg-linear-to-r from-transparent via-stone-300 to-transparent"
          />
          <Container>
            <Reveal>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-600">
                Keep Exploring
              </p>
              <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                Related coaching services
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-600">
                Each offering supports a different part of your career and leadership journey — explore what
                fits next.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((item, index) => (
                <Reveal key={item.service_id} delay={index * 0.08}>
                  <ServiceCard service={item} index={index} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      <BuildTogetherSection secondaryHref="/services" secondaryLabel="View All Services" />
    </>
  );
}
