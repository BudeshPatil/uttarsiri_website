"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Compass, Hammer, PenTool, Rocket, type LucideIcon } from "lucide-react";
import styles from "./ProcessStepper.module.css";

type Step = {
  number: string;
  title: string;
  summary: string;
  heading: string;
  description: string;
  activities: string[];
  outcome: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
};

const STEPS: Step[] = [
  {
    number: "01",
    title: "Discover",
    summary: "Goals, audience, and scope",
    heading: "Understanding your vision",
    description:
      "We start by learning about your business, your customers, and what is holding you back today, so the project begins with a clear, shared direction.",
    activities: ["Initial consultation", "Goals and audience review", "Competitor research", "Scope and priorities"],
    outcome: "A shared understanding of what we are building and why.",
    icon: Compass,
    image: "/images/iv-12.jpg",
    imageAlt: "Two people talking through ideas at a table",
  },
  {
    number: "02",
    title: "Design",
    summary: "Structure, flows, and visuals",
    heading: "Shaping the experience",
    description:
      "We turn the direction into layouts and visuals you can react to, refining navigation, hierarchy, and responsive behaviour together before anything is built.",
    activities: ["Sitemap and structure", "Wireframes", "Visual interface design", "Feedback rounds"],
    outcome: "An approved design direction, ready to build.",
    icon: PenTool,
    image: "/images/iv-02.jpg",
    imageAlt: "A laptop on a desk in a softly lit design workspace",
  },
  {
    number: "03",
    title: "Build",
    summary: "Development and testing",
    heading: "Turning designs into reality",
    description:
      "We develop in focused iterations with regular check-ins, so you can see real progress and give feedback while there is still time to shape it.",
    activities: ["Responsive development", "Content and integrations", "Regular progress demos", "Testing across devices"],
    outcome: "A tested website or app, reviewed with you along the way.",
    icon: Hammer,
    image: "/images/iv-05.jpg",
    imageAlt: "Code on a laptop screen during development",
  },
  {
    number: "04",
    title: "Launch & grow",
    summary: "Go live and keep improving",
    heading: "Ready for the world",
    description:
      "After a final review, we prepare the release and help you go live with confidence — then stay close to improve what matters as your business grows.",
    activities: ["Final review and approval", "Deployment and setup", "Live verification", "Ongoing support"],
    outcome: "A live product, and a partner for what comes next.",
    icon: Rocket,
    image: "/images/iv-10.jpg",
    imageAlt: "A bright stream of blue light suggesting a launch",
  },
];

export default function ProcessStepper() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const total = STEPS.length;

  const select = (index: number, focus = false) => {
    const next = (index + total) % total;
    setActive(next);

    const list = listRef.current;
    const tab = tabRefs.current[next];
    if (list && tab && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: tab.offsetLeft - 20, behavior: "smooth" });
    }
    if (focus) tab?.focus({ preventScroll: true });
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keyMap: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: total - 1,
    };
    if (!(event.key in keyMap)) return;
    event.preventDefault();
    select(keyMap[event.key], true);
  };

  return (
    <div className={styles.stepper} style={{ "--progress": active / (total - 1) } as React.CSSProperties}>
      <div ref={listRef} className={styles.tabs} role="tablist" aria-label="Project steps">
        <span className={styles.track} aria-hidden="true">
          <span className={styles.trackFill} />
        </span>
        {STEPS.map((step, index) => {
          const Icon = step.icon;
          const selected = index === active;

          return (
            <button
              key={step.number}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${index}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${index}`}
              tabIndex={selected ? 0 : -1}
              className={styles.tab}
              data-done={index < active || undefined}
              onClick={() => select(index)}
              onKeyDown={onTabKeyDown}
            >
              <span className={styles.tabDot} aria-hidden="true">
                {index < active ? <Check size={16} strokeWidth={2.2} /> : <Icon size={17} strokeWidth={1.8} />}
              </span>
              <span className={styles.tabText}>
                <span className={styles.tabNumber}>Step {step.number}</span>
                <span className={styles.tabTitle}>{step.title}</span>
                <span className={styles.tabSummary}>{step.summary}</span>
              </span>
            </button>
          );
        })}
      </div>

      {STEPS.map((step, index) => (
        <div
          key={step.number}
          role="tabpanel"
          id={`${baseId}-panel-${index}`}
          aria-labelledby={`${baseId}-tab-${index}`}
          hidden={index !== active}
          className={styles.panel}
        >
          <div className={styles.panelMedia}>
            <Image src={step.image} alt={step.imageAlt} fill sizes="(max-width: 900px) calc(100vw - 40px), 340px" />
            <span className={styles.panelBadge}>
              {step.number} / {String(total).padStart(2, "0")}
            </span>
          </div>

          <div className={styles.panelBody}>
            <h3>{step.heading}</h3>
            <p className={styles.panelText}>{step.description}</p>

            <div className={styles.panelDetails}>
              <div>
                <p className={styles.panelLabel}>What happens</p>
                <ul className={styles.activities}>
                  {step.activities.map((activity) => (
                    <li key={activity}>
                      <Check aria-hidden="true" size={15} strokeWidth={2.2} />
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.outcome}>
                <p className={styles.panelLabel}>What you get</p>
                <p>{step.outcome}</p>
              </div>
            </div>

            <div className={styles.panelNav}>
              <button
                type="button"
                className={styles.navButton}
                onClick={() => select(index - 1)}
                disabled={index === 0}
                aria-label="Previous step"
              >
                <ArrowLeft aria-hidden="true" size={17} strokeWidth={1.8} />
              </button>
              {index < total - 1 ? (
                <button type="button" className={styles.nextButton} onClick={() => select(index + 1)}>
                  Next: {STEPS[index + 1].title}
                  <ArrowRight aria-hidden="true" size={16} strokeWidth={1.8} />
                </button>
              ) : (
                <Link href="/contact" className={styles.nextButton}>
                  Start your project
                  <ArrowRight aria-hidden="true" size={16} strokeWidth={1.8} />
                </Link>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
