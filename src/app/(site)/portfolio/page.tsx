import Link from "next/link";
import {
  Accessibility,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Gauge,
  LifeBuoy,
  MonitorSmartphone,
  PencilLine,
  Plus,
  Search,
} from "lucide-react";
import { getPublicProjects } from "@/services/public.service";
import { PROCESS_STEPS, SITE } from "@/constants/site";
import { SERVICE_MENU } from "@/constants/navigation";
import { getServiceIcon } from "@/constants/serviceIcons";
import { CONCEPT_PROJECTS, isDigitalProject } from "@/content/projects";
import ProjectSlider from "@/components/portfolio/ProjectSlider";
import ConceptArtwork from "@/components/portfolio/ConceptArtwork";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, faqSchema, pageMetadata, webPageSchema } from "@/lib/seo";
import styles from "./PortfolioPage.module.css";

const PROJECTS_DESCRIPTION =
  "Explore website, eCommerce, UI/UX, and custom web application projects from Innoventies, a web design and development studio in Bengaluru.";

export const metadata = pageMetadata({ title: "Projects & Website Portfolio", description: PROJECTS_DESCRIPTION, path: "/portfolio" });

// Project records are managed separately and should refresh without a rebuild.
export const revalidate = 60;

const HERO_THEMES = ["website", "application", "commerce"] as const;
const HERO_CONCEPTS = HERO_THEMES.map((theme) => CONCEPT_PROJECTS.find((concept) => concept.theme === theme)).filter(
  (concept) => concept !== undefined,
);

const HERO_POINTS = ["Responsive on every screen", "Built on modern technology", "Support after launch"];

const STANDARDS = [
  {
    icon: MonitorSmartphone,
    title: "Responsive on every screen",
    description: "Layouts designed and tested for phones, tablets, laptops, and large displays.",
  },
  {
    icon: Gauge,
    title: "Fast by default",
    description: "Optimised images, lean code, and quick load times that keep visitors engaged.",
  },
  {
    icon: Accessibility,
    title: "Accessible foundations",
    description: "Readable contrast, keyboard support, and clear structure for more people to use.",
  },
  {
    icon: Search,
    title: "Search-ready",
    description: "Clean markup, metadata, and page structure that search engines understand.",
  },
  {
    icon: PencilLine,
    title: "Easy to keep current",
    description: "Content and structure set up so updates stay simple as your business changes.",
  },
  {
    icon: LifeBuoy,
    title: "Support after launch",
    description: "Practical ongoing care, fixes, and improvements whenever you need them.",
  },
];

function getFaqs(isConceptGallery: boolean) {
  return [
    ...(isConceptGallery
      ? [
          {
            question: "Are these real client projects?",
            answer:
              "Not yet. The work shown here is a set of illustrative concepts based on our services. Completed client projects will appear on this page as they are approved for sharing.",
          },
        ]
      : []),
    {
      question: "How long does a typical project take?",
      answer:
        "It depends on scope. A focused website can move quickly, while custom applications take longer. After an initial conversation we share a timeline with clear milestones, so you always know what comes next.",
    },
    {
      question: "Can you redesign or improve our existing website?",
      answer:
        "Yes. We can refresh the design, improve speed and usability, or rebuild on a modern stack while keeping the parts that already work well.",
    },
    {
      question: "What do you need from us to get started?",
      answer:
        "A short conversation about your goals, your audience, and any existing brand or content. We guide you through everything else, step by step.",
    },
    {
      question: "Do you support projects after launch?",
      answer:
        "Yes. Ongoing maintenance, updates, and improvements can be part of the engagement, so your website or product keeps moving forward.",
    },
  ];
}

export default async function PortfolioPage() {
  const projects = await getPublicProjects({ limit: "50" });
  const relevantProjects = projects.filter(isDigitalProject);
  const hasPublishedWork = relevantProjects.length > 0;
  const faqs = getFaqs(!hasPublishedWork);

  return (
    <div className={styles.projects}>
      <JsonLd
        data={[
          webPageSchema({ type: "CollectionPage", name: `Projects | ${SITE.name}`, description: PROJECTS_DESCRIPTION, path: "/portfolio" }),
          breadcrumbSchema([{ name: "Projects", path: "/portfolio" }]),
          faqSchema(faqs),
        ]}
      />
      <section className={styles.hero}>
        <div className={`${styles.container} ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <p className={styles.chip}>
              <span className={styles.chipDot} aria-hidden="true" />
              Projects · Latest work
            </p>
            <h1>
              Ideas transformed into <em>digital experiences.</em>
            </h1>
            <p className={styles.heroLead}>
              Explore our work across websites, e-commerce, UI/UX, custom applications, and brand identity. Each
              project starts with a clear purpose and takes shape through thoughtful design and practical technology.
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href="/contact">
                Start a project
                <span aria-hidden="true">
                  <ArrowUpRight size={18} strokeWidth={2} />
                </span>
              </Link>
              <a className={styles.secondaryButton} href="#work">
                Browse the work
                <ArrowDown aria-hidden="true" size={16} strokeWidth={1.8} />
              </a>
            </div>
            <ul className={styles.heroPoints}>
              {HERO_POINTS.map((point) => (
                <li key={point}>
                  <Check aria-hidden="true" size={16} strokeWidth={2.2} />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.collage} aria-hidden="true">
            {HERO_CONCEPTS.map((concept) => (
              <div className={styles.collageCard} key={concept.id}>
                <ConceptArtwork
                  artworkLabel={concept.artworkLabel}
                  artworkHeading={concept.artworkHeading}
                  theme={concept.theme}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.spotlight} id="work" aria-labelledby="work-heading">
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.eyebrow}>Our work</p>
              <h2 id="work-heading">
                Latest <em>projects.</em>
              </h2>
            </div>
            <p>Swipe, drag, or use the arrows to explore the goals and deliverables behind each project.</p>
          </div>
        </div>
        <ProjectSlider projects={relevantProjects} />
      </section>

      <section className={styles.capabilities} aria-labelledby="capabilities-heading">
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.eyebrow}>What we build</p>
              <h2 id="capabilities-heading">
                One team for every part of your <em>digital presence.</em>
              </h2>
            </div>
            <Link className={styles.textLink} href="/services">
              Explore all services <ArrowRight aria-hidden="true" size={16} strokeWidth={1.8} />
            </Link>
          </div>
          <ul className={styles.capabilityGrid}>
            {SERVICE_MENU.map((service, index) => {
              const Icon = getServiceIcon(service.href);
              return (
                <li key={service.href}>
                  <Link className={styles.capability} href={service.href}>
                    <span className={styles.capabilityTop}>
                      <span className={styles.capabilityIcon} aria-hidden="true">
                        <Icon size={22} strokeWidth={1.6} />
                      </span>
                      <span className={styles.capabilityIndex}>{String(index + 1).padStart(2, "0")}</span>
                    </span>
                    <span className={styles.capabilityTitle}>{service.label}</span>
                    <span className={styles.capabilityText}>{service.description}</span>
                    <span className={styles.capabilityLink}>
                      Learn more <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.8} />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className={styles.process} aria-labelledby="process-heading">
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.eyebrow}>How projects come together</p>
              <h2 id="process-heading">A clear path from first idea to launch.</h2>
            </div>
            <Link className={styles.textLink} href="/process">
              See our full process <ArrowRight aria-hidden="true" size={16} strokeWidth={1.8} />
            </Link>
          </div>
          <ol className={styles.steps}>
            {PROCESS_STEPS.map((step) => (
              <li className={styles.step} key={step.step}>
                <span className={styles.stepNumber}>{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.standards} aria-labelledby="standards-heading">
        <div className={`${styles.container} ${styles.standardsInner}`}>
          <div className={styles.standardsIntro}>
            <p className={styles.eyebrow}>Included in every build</p>
            <h2 id="standards-heading">
              Quality you can feel, <em>on every screen.</em>
            </h2>
            <p>
              Whatever we create, the same foundations come as standard, so your project looks good, works well,
              and keeps working as you grow.
            </p>
          </div>
          <ul className={styles.standardsGrid}>
            {STANDARDS.map(({ icon: Icon, title, description }) => (
              <li className={styles.standard} key={title}>
                <span className={styles.standardIcon} aria-hidden="true">
                  <Icon size={20} strokeWidth={1.7} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.faq} aria-labelledby="faq-heading">
        <div className={`${styles.container} ${styles.faqInner}`}>
          <div className={styles.faqIntro}>
            <p className={styles.eyebrow}>Questions</p>
            <h2 id="faq-heading">Before you start a project.</h2>
            <p>
              Can&apos;t find what you&apos;re looking for?{" "}
              <Link href="/contact">Ask us directly</Link>.
            </p>
          </div>
          <div className={styles.faqList}>
            {faqs.map((faq) => (
              <details className={styles.faqItem} key={faq.question}>
                <summary>
                  {faq.question}
                  <span className={styles.faqIcon} aria-hidden="true">
                    <Plus size={18} strokeWidth={1.8} />
                  </span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
