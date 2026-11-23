import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SITE } from "@/constants/site";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";
import styles from "./ProcessPage.module.css";

const PROCESS_DESCRIPTION =
  "How Innoventies delivers website and web application projects: discovery, planning, UI/UX design, development, testing, launch, and ongoing support — with clear milestones at every step.";

export const metadata = pageMetadata({ title: "Our Website Development Process", description: PROCESS_DESCRIPTION, path: "/process" });

const steps = [
  {
    id: "discovery",
    number: "01",
    name: "Discovery & research",
    title: "Understanding your vision",
    description:
      "We begin by learning about your business, audience, challenges, competitors, and objectives. This gives us the context to understand what you need and define a clear direction for the project.",
    activities: ["Initial consultation", "Business and requirements review", "Audience and competitor research", "Project goals and scope"],
    image: "/images/iv-12.jpg",
    alt: "Two people sharing ideas during a project discussion",
  },
  {
    id: "strategy",
    number: "02",
    name: "Strategy & planning",
    title: "Building the right strategy",
    description:
      "With the requirements understood, we shape a practical plan together. We map the structure, features, content needs, technology choices, and priorities before design and development begin.",
    activities: ["Project plan and priorities", "Sitemap and content structure", "Feature planning", "Technology and timeline discussion"],
    image: "/images/iv-03.jpg",
    alt: "Abstract strands of light representing connected ideas",
  },
  {
    id: "design",
    number: "03",
    name: "UI/UX design",
    title: "Designing the experience",
    description:
      "We turn the direction into a clear, engaging experience. Layouts, visual hierarchy, navigation, and responsive behavior are considered together so people can find what they need and understand what to do next.",
    activities: ["Layouts and wireframes", "Visual interface design", "User experience review", "Responsive design planning", "Design review and feedback"],
    image: "/images/iv-02.jpg",
    alt: "A digital workstation prepared for interface design",
  },
  {
    id: "development",
    number: "04",
    name: "Development",
    title: "Turning designs into reality",
    description:
      "Once the design direction is approved, we build the website or application using technologies suited to the project. We focus on responsive implementation, maintainable code, and the functionality the work calls for.",
    activities: ["Front-end development", "Back-end development when needed", "Content and asset integration", "Responsive implementation", "Feature and API integration"],
    image: "/images/iv-05.jpg",
    alt: "A developer working with code on a laptop",
  },
  {
    id: "quality-assurance",
    number: "05",
    name: "Testing & quality assurance",
    title: "Refining every detail",
    description:
      "Before launch, we review the experience to find and resolve issues. We check important features, layouts, navigation, forms, and responsive behavior across the agreed project scope.",
    activities: ["Functional checks", "Desktop, tablet, and mobile review", "Browser compatibility checks", "Form and navigation checks", "Bug fixes and final review"],
    image: "/images/iv-06.jpg",
    alt: "A digital network visual representing connected systems",
  },
  {
    id: "launch",
    number: "06",
    name: "Launch & delivery",
    title: "Ready for the world",
    description:
      "After the final review and approval, we prepare the project for release. Depending on the agreed scope, we help with deployment, domain and hosting configuration, verification, and handover.",
    activities: ["Final review and approval", "Deployment preparation", "Domain and hosting setup when included", "Live site verification", "Project handover"],
    image: "/images/iv-10.jpg",
    alt: "A stream of light suggesting a digital launch",
  },
  {
    id: "support",
    number: "07",
    name: "Support & improvement",
    title: "Supporting your growth",
    description:
      "Our relationship can continue after launch. Where it is part of the agreed scope, we can help with maintenance, updates, fixes, improvements, and planning for what comes next.",
    activities: ["Website updates", "Maintenance when agreed", "Issue resolution", "Feature improvements", "Future development planning"],
    image: "/images/iv-20.jpg",
    alt: "A small plant growing beside a balanced stack of stones",
  },
];

const commitments = [
  {
    number: "01",
    title: "Clear communication",
    description: "We aim to keep project discussions, requirements, and feedback clear throughout the work.",
  },
  {
    number: "02",
    title: "A collaborative approach",
    description: "We invite feedback at important stages and work together to keep decisions aligned with the project goals.",
  },
  {
    number: "03",
    title: "Attention to detail",
    description: "We review design, usability, responsiveness, and functionality as the experience takes shape.",
  },
  {
    number: "04",
    title: "Built around your goals",
    description: "We make project decisions with your requirements, audience, and business objectives in mind.",
  },
];

export default function ProcessPage() {
  return (
    <main className={styles.process}>
      <JsonLd
        data={[
          webPageSchema({ name: `Our process | ${SITE.name}`, description: PROCESS_DESCRIPTION, path: "/process" }),
          breadcrumbSchema([{ name: "Process", path: "/process" }]),
        ]}
      />
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Our process · Innoventies</p>
          <h1>From the first idea to the <em>final launch.</em></h1>
          <div className={styles.heroFooter}>
            <p>
              Every successful digital experience starts with a clear plan. We work collaboratively
              to understand your goals, shape a thoughtful design, build a useful solution, and get
              it ready for the people it is meant to serve.
            </p>
            <Link className="studio-footer-cta" href="/contact">
              Start your project <span aria-hidden="true"><ArrowUpRight size={16} strokeWidth={1.4} /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.stepsSection} aria-labelledby="process-steps-heading">
        <div className={styles.stepsHeading}>
          <p className={styles.eyebrow}>A considered way of working</p>
          <h2 id="process-steps-heading">One clear step at a time.</h2>
          <p>Every project is different. These stages give us a shared path, with room to adapt to your scope and needs.</p>
        </div>

        <nav className={styles.stepIndex} aria-label="Jump to a process stage">
          {steps.map((step) => (
            <a key={step.id} href={`#${step.id}`}>
              <span>{step.number}</span>{step.name}<ArrowUpRight aria-hidden="true" size={13} />
            </a>
          ))}
        </nav>

        <ol className={styles.steps}>
          {steps.map((step) => (
            <li className={styles.step} id={step.id} key={step.id}>
              <div className={styles.stepVisual}>
                <Image
                  src={step.image}
                  alt={step.alt}
                  fill
                  priority={step.number === "01"}
                  sizes="(max-width: 760px) 100vw, 46vw"
                />
                <span className={styles.imageStep}>{step.number} / 07</span>
              </div>
              <div className={styles.stepContent}>
                <p className={styles.stepKicker}><span>{step.number}</span> {step.name}</p>
                <h3>{step.title}</h3>
                <p className={styles.stepDescription}>{step.description}</p>
                <p className={styles.activitiesLabel}>What this can include</p>
                <ul className={styles.activities}>
                  {step.activities.map((activity) => <li key={activity}>{activity}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.commitment}>
        <div className={styles.commitmentHeading}>
          <p className={styles.eyebrow}>Our commitment</p>
          <h2>A clear process.<br />A better experience.</h2>
          <p>Good work comes from shared understanding and considered decisions along the way.</p>
        </div>
        <ol className={styles.commitmentList}>
          {commitments.map((item) => (
            <li key={item.number}>
              <span>{item.number}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.closing}>
        <p className={styles.eyebrow}>Have an idea?</p>
        <h2>Let&apos;s make it happen.</h2>
        <p>Whether you need a business website, an e-commerce store, or a custom digital solution, let&apos;s discuss your requirements and find the right way forward.</p>
        <Link className={styles.closingLink} href="/contact">
          Let&apos;s talk <ArrowRight aria-hidden="true" size={16} strokeWidth={1.4} />
        </Link>
      </section>
    </main>
  );
}
