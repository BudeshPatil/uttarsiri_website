import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarCheck,
  Feather,
  HeartHandshake,
  LifeBuoy,
  Mail,
  MessageCircle,
  MessagesSquare,
  Plus,
  RefreshCw,
  Sparkles,
  Target,
  UserRound,
  Users,
} from "lucide-react";
import { SITE, WHY_CHOOSE_US, getWhatsAppUrl } from "@/constants/site";
import { getServiceIcon } from "@/constants/serviceIcons";
import { CONCEPT_PROJECTS } from "@/content/projects";
import { BLOG_POSTS } from "@/content/blogs";
import ConceptArtwork from "@/components/portfolio/ConceptArtwork";
import HeroGlobe from "./HeroGlobe";
import ProcessStepper from "./ProcessStepper";
import styles from "./InnoventiesHomeReference.module.css";

const FEATURED_THEMES = ["website", "commerce", "application"];
const featuredWork = CONCEPT_PROJECTS.filter((project) => FEATURED_THEMES.includes(project.theme));

const latestPosts = [...BLOG_POSTS]
  .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate))
  .slice(0, 3);

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

type HomeService = {
  title: string;
  description: string;
  href: string;
  tags: string[];
  variant?: "featured" | "wide";
};

const services: HomeService[] = [
  {
    title: "Website design & development",
    description:
      "Distinctive, responsive websites built around your business and the people you want to reach — fast, accessible, and easy to manage.",
    href: "/services#website-design",
    tags: ["Business websites", "Landing pages", "Redesigns"],
    variant: "featured",
  },
  {
    title: "Custom web applications",
    description: "Purpose-built applications that make complex services and everyday workflows feel simple.",
    href: "/services#web-applications",
    tags: ["Dashboards", "Workflows", "APIs"],
  },
  {
    title: "E-commerce solutions",
    description: "Thoughtful online stores that make it easier for customers to discover and buy.",
    href: "/services#ecommerce",
    tags: ["Storefronts", "Catalogues", "Payments"],
  },
  {
    title: "UI/UX design",
    description: "Clear, considered digital experiences shaped by real user needs and business goals.",
    href: "/services#ui-ux-design",
    tags: ["Research", "Prototypes", "Interfaces"],
  },
  {
    title: "Branding & rebranding",
    description: "Identities and visual systems that tell your story consistently, wherever people meet you.",
    href: "/services#branding",
    tags: ["Logos", "Identity", "Guidelines"],
  },
  {
    title: "Website care & support",
    description: "Ongoing improvements and practical support to help your digital presence keep moving after launch.",
    href: "/services#maintenance",
    tags: ["Updates", "Performance", "Security"],
    variant: "wide",
  },
];

const APPROACH_PRINCIPLES = [
  {
    icon: MessagesSquare,
    title: "Listen first",
    description: "We start with your goals, your customers, and what is not working today.",
  },
  {
    icon: Users,
    title: "Create together",
    description: "You see ideas early and shape them with us — not just at the final reveal.",
  },
  {
    icon: Feather,
    title: "Keep it simple",
    description: "Clear journeys and plain language, so people find what they need quickly.",
  },
  {
    icon: RefreshCw,
    title: "Keep improving",
    description: "After launch we learn from real use and refine what matters most.",
  },
];

const APPROACH_EXPECTATIONS = [
  {
    icon: UserRound,
    title: "One point of contact",
    description: "A dedicated person who knows your project from start to finish.",
  },
  {
    icon: CalendarCheck,
    title: "Clear scope & timelines",
    description: "Agreed milestones, so you always know what is happening next.",
  },
  {
    icon: LifeBuoy,
    title: "Support after launch",
    description: "Practical help with updates, fixes, and new ideas as you grow.",
  },
];

export const HOME_FAQS = [
  {
    question: "What can Innoventies help my business with?",
    answer: "We design and build websites, web applications, e-commerce experiences, and ongoing digital support.",
  },
  {
    question: "Can you work with our existing website or product?",
    answer: "Yes. We can improve an existing experience, add new capabilities, or help plan a broader rebuild.",
  },
  {
    question: "How does a project get started?",
    answer: "We begin with a conversation about your goals, audience, and constraints, then agree on a practical next step.",
  },
  {
    question: "How long does a project take?",
    answer:
      "It depends on scope. After our first conversation we share a plan with clear milestones, so you know what to expect and when.",
  },
  {
    question: "Do you provide support after launch?",
    answer: "Yes. Ongoing maintenance and iterative improvements can be included in the engagement.",
  },
  {
    question: "Do you work with businesses outside Bengaluru?",
    answer: "Yes. We are based in Bengaluru and happily work with clients remotely, wherever they are.",
  },
];

const PROMISES = [
  {
    icon: Sparkles,
    title: "Care in every detail",
    description: "Design, usability, and responsiveness are reviewed as the work takes shape — not just at the end.",
  },
  {
    icon: MessageCircle,
    title: "Clear, honest communication",
    description: "Plain-language updates and straight answers, so you always know where things stand.",
  },
  {
    icon: Target,
    title: "Built around your goals",
    description: "Every decision is weighed against your audience, requirements, and business objectives.",
  },
  {
    icon: LifeBuoy,
    title: "With you after launch",
    description: "Updates, fixes, and improvements as your business grows — whenever you need them.",
  },
];

function CircleLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link className={styles.circleLink} href={href}>
      <span>{children}</span>
      <span aria-hidden="true" className={styles.circleArrow}>
        <ArrowUpRight size={17} strokeWidth={1.4} />
      </span>
    </Link>
  );
}

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Innoventies · Digital studio</p>
          <h1>
            Digital experiences for businesses ready to <em>move forward.</em>
          </h1>
          <p className={styles.heroDescription}>
            We bring clear thinking, thoughtful design, and reliable technology together to move your business online.
          </p>
          <CircleLink href="/portfolio">See our work</CircleLink>
        </div>

        <div className={styles.heroVisual}>
          <HeroGlobe />
        </div>
      </div>
      <div className={styles.heroFootnote}>
        <span>Thoughtful digital work, made for people.</span>
        <ArrowDownRight aria-hidden="true" size={19} strokeWidth={1.3} />
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className={styles.services} id="services" aria-labelledby="services-heading">
      <div className={styles.sectionHead}>
        <div>
          <p className={styles.eyebrow}>What we offer</p>
          <h2 id="services-heading">
            Everything you need to grow <em>online.</em>
          </h2>
        </div>
        <div className={styles.servicesAside}>
          <p>
            From the first idea to ongoing support, we make digital tools that bring clarity to your business and its
            customers.
          </p>
          <CircleLink href="/services">Explore our services</CircleLink>
        </div>
      </div>
      <ul className={styles.serviceGrid}>
        {services.map(({ title, description, href, tags, variant }, index) => {
          const Icon = getServiceIcon(href);
          const variantClass = variant ? styles[variant] : "";

          return (
            <li key={title} className={`${styles.serviceItem} ${variantClass}`}>
              <Link href={href} className={styles.serviceCard}>
                {variant === "featured" && (
                  <span className={styles.serviceMedia}>
                    <Image
                      src="/images/iv-06.jpg"
                      alt=""
                      fill
                      sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 1000px) 90vw, 380px"
                    />
                  </span>
                )}
                <span className={styles.serviceTop}>
                  <span className={styles.serviceIcon} aria-hidden="true">
                    <Icon size={20} strokeWidth={1.6} />
                  </span>
                  <span className={styles.serviceNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                </span>
                <span className={styles.serviceBody}>
                  <h3>{title}</h3>
                  <span className={styles.serviceText}>{description}</span>
                </span>
                <span className={styles.serviceFoot}>
                  <span className={styles.serviceTags}>
                    {tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </span>
                  <span className={styles.serviceArrow} aria-hidden="true">
                    <ArrowUpRight size={17} strokeWidth={1.6} />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function WhyUs() {
  return (
    <section className={styles.why} aria-labelledby="why-heading">
      <div className={styles.sectionHead}>
        <div>
          <p className={styles.eyebrow}>Why Innoventies</p>
          <h2 id="why-heading">
            A partner that thinks beyond the <em>launch.</em>
          </h2>
        </div>
        <p>
          We combine strategy, design, and engineering in one team, so every decision stays connected to what you
          want to achieve.
        </p>
      </div>
      <ol className={styles.whyGrid}>
        {WHY_CHOOSE_US.map((item, index) => (
          <li key={item.title}>
            <span className={styles.whyIndex}>{String(index + 1).padStart(2, "0")}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Process() {
  return (
    <section className={styles.process} aria-labelledby="how-we-work-heading">
      <div className={styles.sectionHead}>
        <div>
          <p className={styles.eyebrow}>How we work</p>
          <h2 id="how-we-work-heading">
            One clear step at a <em>time.</em>
          </h2>
        </div>
        <div className={styles.servicesAside}>
          <p>Four simple stages, with you involved at every one. Tap a step to see what happens and what you get.</p>
          <CircleLink href="/process">See our full process</CircleLink>
        </div>
      </div>
      <ProcessStepper />
    </section>
  );
}

function WorkPreview() {
  return (
    <section className={styles.work} aria-labelledby="work-heading">
      <div className={styles.sectionHead}>
        <div>
          <p className={styles.eyebrow}>Selected projects</p>
          <h2 id="work-heading">
            Ideas we bring to <em>life.</em>
          </h2>
        </div>
        <CircleLink href="/portfolio">View all projects</CircleLink>
      </div>
      <ul className={styles.cardRow}>
        {featuredWork.map((project) => (
          <li key={project.id}>
            <Link href="/portfolio" className={styles.workCard}>
              <span className={styles.workMedia}>
                <ConceptArtwork
                  artworkLabel={project.artworkLabel}
                  artworkHeading={project.artworkHeading}
                  theme={project.theme}
                />
                <span className={styles.workBadge}>Concept</span>
              </span>
              <span className={styles.cardMeta}>{project.category}</span>
              <span className={styles.cardTitle}>{project.title}</span>
              <span className={styles.cardText}>{project.goal}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Insights() {
  return (
    <section className={styles.insights} aria-labelledby="insights-heading">
      <div className={styles.sectionHead}>
        <div>
          <p className={styles.eyebrow}>Insights</p>
          <h2 id="insights-heading">
            Practical ideas for growing <em>online.</em>
          </h2>
        </div>
        <CircleLink href="/blog">Read the blog</CircleLink>
      </div>
      <ul className={styles.cardRow}>
        {latestPosts.map((post) => (
          <li key={post.id}>
            <Link href={`/blog/${post.slug}`} className={styles.postCard}>
              <span className={styles.postImage}>
                <Image src={post.featuredImage} alt={post.altText} fill sizes="(max-width: 900px) 78vw, 30vw" />
              </span>
              <span className={styles.cardMeta}>
                {post.category} · {post.readingTime}
              </span>
              <span className={styles.cardTitle}>{post.title}</span>
              <span className={styles.cardText}>{post.excerpt}</span>
              <time className={styles.postDate} dateTime={post.publishedDate}>
                {dateFormatter.format(new Date(post.publishedDate))}
              </time>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Story() {
  return (
    <section className={styles.story} id="about" aria-labelledby="approach-heading">
      <span className={styles.processAnchor} id="process" aria-hidden="true" />
      <div className={styles.sectionHead}>
        <div>
          <p className={styles.eyebrow}>Our approach</p>
          <h2 id="approach-heading">
            Technology works best when it feels <em>human.</em>
          </h2>
        </div>
        <p>
          Behind every website and app are real people — your team and your customers. We design for them first, then
          choose the technology that serves them best.
        </p>
      </div>

      <div className={styles.storyFeature}>
        <div className={styles.storyMedia}>
          <div className={styles.storyImage}>
            <Image
              src="/images/iv-16.jpg"
              alt="A team celebrating together around a shared work table"
              fill
              sizes="(max-width: 900px) calc(100vw - 40px), 52vw"
            />
          </div>
          <span className={styles.storyChip}>
            <Users aria-hidden="true" size={15} strokeWidth={1.8} />
            People-first process
          </span>
          <div className={styles.storyNote}>
            <span className={styles.storyNoteIcon} aria-hidden="true">
              <HeartHandshake size={20} strokeWidth={1.6} />
            </span>
            <span>
              <strong>Made around your goals</strong>
              Every decision traces back to your business and the people it serves.
            </span>
          </div>
        </div>

        <div className={styles.storyCopy}>
          <h3>Good digital work starts by understanding the people behind it.</h3>
          <p>
            We listen before we design, keep the process collaborative, and bring each detail back to what your business
            and its customers actually need. No jargon, no guesswork — just clear thinking and careful craft.
          </p>
          <ul className={styles.principles}>
            {APPROACH_PRINCIPLES.map(({ icon: Icon, title, description }) => (
              <li key={title}>
                <span className={styles.principleIcon} aria-hidden="true">
                  <Icon size={18} strokeWidth={1.7} />
                </span>
                <span>
                  <h4>{title}</h4>
                  <p>{description}</p>
                </span>
              </li>
            ))}
          </ul>
          <div className={styles.storyActions}>
            <Link href="/about" className={styles.primaryButton}>
              Get to know us
              <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.8} />
            </Link>
            <CircleLink href="/process">See how we work</CircleLink>
          </div>
        </div>
      </div>

      <div className={styles.expect}>
        <p className={styles.expectTitle}>What you can expect</p>
        <ul className={styles.expectList}>
          {APPROACH_EXPECTATIONS.map(({ icon: Icon, title, description }) => (
            <li key={title}>
              <Icon aria-hidden="true" size={20} strokeWidth={1.6} />
              <span>
                <strong>{title}</strong>
                {description}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Promise() {
  return (
    <section className={styles.promise} id="promise" aria-labelledby="promise-heading">
      <div className={styles.promiseInner}>
        <div className={styles.promiseIntro}>
          <div>
            <p className={styles.eyebrow}>Our promise</p>
            <h2 id="promise-heading">
              Beyond the brief. <em>Built for what&apos;s next.</em>
            </h2>
          </div>
          <p>
            We bring care to the details and stay close to the people we work with, creating useful digital experiences
            that can grow alongside your business.
          </p>
        </div>

        <ul className={styles.promiseGrid}>
          {PROMISES.map(({ icon: Icon, title, description }, index) => (
            <li key={title}>
              <span className={styles.promiseTop}>
                <span className={styles.promiseIcon} aria-hidden="true">
                  <Icon size={20} strokeWidth={1.6} />
                </span>
                <span className={styles.promiseNumber} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>

        <div className={styles.faqBlock}>
          <div className={styles.faqAside}>
            <h3>What would you like to know?</h3>
            <p>Answers to a few common questions. Can&apos;t find yours? We&apos;re happy to help.</p>
            <div className={styles.faqContact}>
              <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className={styles.faqPrimary}>
                <MessageCircle aria-hidden="true" size={17} strokeWidth={1.8} />
                Chat on WhatsApp
              </a>
              <a href={`mailto:${SITE.email}`} className={styles.faqSecondary}>
                <Mail aria-hidden="true" size={17} strokeWidth={1.8} />
                {SITE.email}
              </a>
            </div>
          </div>
          <div className={styles.faqList}>
            {HOME_FAQS.map((faq, index) => (
              <details key={faq.question} name="home-faq" open={index === 0}>
                <summary>
                  <span>{faq.question}</span>
                  <span className={styles.faqIcon} aria-hidden="true">
                    <Plus size={18} strokeWidth={1.8} />
                  </span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCallout() {
  return (
    <section className={styles.contactCallout} id="contact">
      <p className={styles.eyebrow}>Have an idea in mind?</p>
      <h2>Let&apos;s make something meaningful.</h2>
      <p>Tell us what you&apos;re working toward. We&apos;ll help you find a clear way to get there.</p>
      <CircleLink href="/contact">Start a conversation</CircleLink>
    </section>
  );
}

export default function InnoventiesHome() {
  return (
    <div className={styles.home}>
      <Hero />
      <Services />
      <WhyUs />
      <Story />
      <Process />
      <WorkPreview />
      <Promise />
      <Insights />
      <ContactCallout />
    </div>
  );
}