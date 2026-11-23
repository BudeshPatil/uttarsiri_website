import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SITE } from "@/constants/site";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";
import styles from "./AboutPage.module.css";

const ABOUT_DESCRIPTION = `Meet ${SITE.name}, a Bengaluru web design and development studio helping growing businesses with websites, eCommerce stores, and custom web applications built around people.`;

export const metadata = pageMetadata({ title: "About Us", description: ABOUT_DESCRIPTION, path: "/about" });

const drivers = [
  {
    title: "Your vision",
    description: "We begin by understanding your business, your audience, and the goals you want to achieve. Every solution starts with listening and a clear direction.",
  },
  {
    title: "Your customers",
    description: "We focus on creating digital experiences that are intuitive, accessible, and easy to use, helping your audience find what they need.",
  },
  {
    title: "Your business goals",
    description: "We approach every project with purpose, combining design and technology to support your business objectives and long-term growth.",
  },
];

const services = [
  {
    title: "Branding & rebranding",
    description: "Logos, visual identities, and brand guidelines that give your business a clear, consistent voice wherever people meet it.",
  },
  {
    title: "Website design & development",
    description: "Responsive, fast websites that explain what you do and make it easy for visitors to take the next step.",
  },
  {
    title: "E-commerce solutions",
    description: "Online stores with considered product discovery, a smooth checkout, and secure payment integration.",
  },
  {
    title: "Custom web applications",
    description: "Dashboards, workflow tools, and integrations built around the way your team actually works.",
  },
  {
    title: "UI/UX design",
    description: "Research, wireframes, and interactive prototypes that turn complex ideas into simple, usable interfaces.",
  },
  {
    title: "Maintenance & support",
    description: "Updates, fixes, performance improvements, and dependable help long after your project goes live.",
  },
];

const approach = [
  {
    title: "Understand",
    description: "We start by listening. Through conversations and research, we learn about your business, your audience, and what success looks like before any design begins.",
  },
  {
    title: "Create",
    description: "We shape the experience, design the interface, and build it with modern, reliable technology, sharing progress along the way so you can give feedback early.",
  },
  {
    title: "Grow",
    description: "After launch we keep improving what matters, from content updates and performance tuning to new features as your business evolves.",
  },
];

const missionVision = [
  {
    title: "Our mission",
    description: "To help businesses of every size build digital experiences that are clear, useful, and easy to use, so they can connect with customers and grow with confidence.",
  },
  {
    title: "Our vision",
    description: "A digital world where good design and dependable technology are within reach for every business, not only the largest ones.",
  },
  {
    title: "Our promise",
    description: "Honest advice, transparent communication, and work we are proud to put our name on, from the first conversation to long after launch.",
  },
];

const principles = [
  {
    title: "We care about the details",
    description: "We pay attention to layout, usability, performance, and the small decisions that make a digital experience feel complete.",
    image: "/images/iv-03.jpg",
  },
  {
    title: "Purposeful design",
    description: "We create designs that communicate clearly and support the needs of the people who use them.",
    image: "/images/iv-06.jpg",
  },
  {
    title: "People first",
    description: "We value collaboration, clear communication, and understanding the people behind every project.",
    image: "/images/iv-09.jpg",
  },
  {
    title: "Creative thinking",
    description: "We explore practical ideas and thoughtful approaches to solve design and development challenges.",
    image: "/images/iv-11.jpg",
  },
  {
    title: "Technology with purpose",
    description: "We choose technologies based on each project’s requirements, maintainability, and intended outcomes.",
    image: "/images/iv-13.jpg",
  },
  {
    title: "Partnership and support",
    description: "We build lasting working relationships through transparent communication and dependable support.",
    image: "/images/iv-15.jpg",
  },
];

export default function AboutPage() {

  return (
    <div className={styles.about}>
      <JsonLd
        data={[
          webPageSchema({ type: "AboutPage", name: `About ${SITE.name}`, description: ABOUT_DESCRIPTION, path: "/about" }),
          breadcrumbSchema([{ name: "About", path: "/about" }]),
        ]}
      />
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>About Innoventies</p>
          <h1>We turn ideas into <em>meaningful digital experiences.</em></h1>
          <div className={styles.heroFooter}>
            <p>
              Innoventies helps businesses build a stronger digital presence through thoughtful design,
              modern web development, and practical technology solutions. Every project should combine
              creativity, usability, and purpose.
            </p>
            <Link className={styles.roundLink} href="/portfolio">
              <span>Explore our projects</span>
              <span aria-hidden="true"><ArrowUpRight size={15} strokeWidth={1.4} /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.belief}>
        <p className={styles.eyebrow}>Our philosophy</p>
        <h2>
          Thoughtful design. <em>Meaningful technology.</em>
        </h2>
        <p>
          Great digital experiences begin with understanding. By combining clear thinking, purposeful
          design, and reliable development, we help businesses communicate better and create more useful
          online experiences.
        </p>
      </section>

      <section className={styles.teamStatement}>
        <p className={styles.eyebrow}>Our story</p>
        <h2>A Bengaluru studio built around clear, useful digital work.</h2>
        <p>
          Innoventies is a digital studio based in Bengaluru, working with businesses across India and beyond.
          We believe technology works best when it is shaped around people, so we bring strategy, design, and
          development together under one roof, keeping every project focused on what matters to you and your
          customers.
        </p>
      </section>

      <section className={styles.principles}>
        <div className={styles.principlesHeading}>
          <p className={styles.eyebrow}>Our approach</p>
          <h2>Three steps from idea to impact.</h2>
        </div>
        <div className={styles.principlesGrid}>
          {approach.map((step, index) => (
            <article className={styles.principle} key={step.title}>
              <p className={styles.principleIndex}>0{index + 1}</p>
              <h3>{step.title}</h3>
              <p className={styles.principleDescription}>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.drivers}>
        <div className={styles.driverImage}>
          <Image
            src="/images/iv-16.jpg"
            alt="A considered workspace for collaborative digital work"
            fill
            sizes="(max-width: 760px) 100vw, 43vw"
          />
        </div>
        <div className={styles.driverContent}>
          <p className={styles.eyebrow}>What drives our work</p>
          <h2>We care about...</h2>
          <div className={styles.driverList}>
            {drivers.map((driver) => (
              <article key={driver.title}>
                <h3>{driver.title}</h3>
                <p>{driver.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.teamStatement}>
        <p className={styles.eyebrow}>A close working relationship</p>
        <h2>The right partner for your digital journey.</h2>
        <p>
          Every successful project starts with a shared understanding of the goal. Innoventies brings
          design and development together to turn ideas into practical digital solutions.
        </p>
      </section>

      <section className={styles.drivers}>
        <div className={styles.driverImage}>
          <Image
            src="/images/iv-20.jpg"
            alt="Smooth stones stacked in balance beside a young plant growing in the sand"
            fill
            sizes="(max-width: 760px) 100vw, 43vw"
          />
        </div>
        <div className={styles.driverContent}>
          <p className={styles.eyebrow}>What we do</p>
          <h2>Everything your digital presence needs.</h2>
          <div className={styles.driverList}>
            {services.map((service) => (
              <article key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.belief}>
        <p className={styles.eyebrow}>Who we work with</p>
        <h2>
          From first launch to <em>the next stage of growth.</em>
        </h2>
        <p>
          We work with startups shaping their first product, small and growing businesses ready for a stronger
          online presence, and established teams modernising the tools they rely on. Whatever the size of the
          project, you get the same care, clear communication, and attention to detail from the first
          conversation to launch and beyond.
        </p>
      </section>

      <section className={styles.drivers}>
        <div className={styles.driverImage}>
          <Image
            src="/images/iv-19.jpg"
            alt="A stack of balanced stones silhouetted against a sunset on the beach"
            fill
            sizes="(max-width: 760px) 100vw, 43vw"
          />
        </div>
        <div className={styles.driverContent}>
          <p className={styles.eyebrow}>Mission &amp; vision</p>
          <h2>Why we do what we do.</h2>
          <div className={styles.driverList}>
            {missionVision.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.principles}>
        <div className={styles.principlesHeading}>
          <p className={styles.eyebrow}>How we work</p>
          <h2>Six things that make Innoventies different.</h2>
        </div>
        <div className={styles.principlesGrid}>
          {principles.map((principle, index) => (
            <article className={styles.principle} key={principle.title}>
              <div className={styles.principleImage}>
                <Image
                  src={principle.image}
                  alt=""
                  fill
                  sizes="(max-width: 680px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <p className={styles.principleIndex}>0{index + 1}</p>
              <h3>{principle.title}</h3>
              <p className={styles.principleDescription}>{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.teamStatement}>
        <p className={styles.eyebrow}>Working with us</p>
        <h2>Clear steps, honest updates, and support you can count on.</h2>
        <p>
          You will always know where your project stands. We agree on scope and milestones up front, share
          regular progress and demos so you can give feedback early, and keep communication simple and direct.
          Once your project is live, we stay on hand for updates, improvements,
          and support whenever you need us.
        </p>
      </section>

      <section className={styles.closing}>
        <div className={styles.closingImage}>
          <Image
            src="/images/iv-11.jpg"
            alt="A focused workspace for building digital products"
            fill
            sizes="(max-width: 760px) 100vw, 48vw"
          />
        </div>
        <div className={styles.closingContent}>
          <p className={styles.eyebrow}>Have a project in mind?</p>
          <h2>Let&apos;s build something meaningful.</h2>
          <p>Have an idea, a website to improve, or a digital project you would like to discuss? Let&apos;s explore how Innoventies can help bring your vision to life.</p>
          <Link className={styles.closingLink} href="/contact">
            Let&apos;s talk <ArrowRight size={16} strokeWidth={1.4} />
          </Link>
        </div>
      </section>
    </div>
  );
}
