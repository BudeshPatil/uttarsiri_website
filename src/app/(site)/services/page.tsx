import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { SITE } from "@/constants/site";
import JsonLd from "@/components/seo/JsonLd";
import { ORGANIZATION_ID, absoluteUrl, breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";
import styles from "./ServicesPage.module.css";

const SERVICES_DESCRIPTION =
  "Website design and development, eCommerce stores, custom web applications, UI/UX design, branding, and website maintenance services from Innoventies in Bengaluru.";

export const metadata = pageMetadata({
  title: "Web Design, Development & eCommerce Services",
  description: SERVICES_DESCRIPTION,
  path: "/services",
});

const services = [
  {
    id: "branding",
    number: "01",
    title: "Branding & rebranding",
    description:
      "Build a distinctive identity that communicates your brand’s personality, values, and vision. Whether you are starting fresh or evolving an existing brand, we bring its story into focus.",
    offerings: ["Brand identity", "Logo design", "Brand guidelines", "Visual identity systems", "Brand refresh"],
    image: "/images/iv-03.jpg",
    imageAlt: "A considered visual identity taking shape",
    imageLabel: "A clearer expression of your brand",
  },
  {
    id: "website-design",
    number: "02",
    title: "Website design & development",
    description:
      "Create a responsive, user-friendly website that communicates your brand clearly and makes every visit feel considered, from the first screen to the smallest detail.",
    offerings: ["Business websites", "Landing pages", "Portfolio websites", "Responsive web design", "Website redesign"],
    image: "/images/iv-06.jpg",
    imageAlt: "A workspace for thoughtful website design",
    imageLabel: "Designed for people and every screen",
  },
  {
    id: "ecommerce",
    number: "03",
    title: "E-commerce solutions",
    description:
      "Make it easier for customers to discover your products and complete a purchase with an online store shaped around your catalogue, your operations, and your customers.",
    offerings: ["Online store development", "Product catalogue management", "Shopping cart integration", "Payment gateway integration", "Storefront customization"],
    image: "/images/iv-08.jpg",
    imageAlt: "Digital commerce experience in progress",
    imageLabel: "A more thoughtful way to shop online",
  },
  {
    id: "web-applications",
    number: "04",
    title: "Custom web applications",
    description:
      "Bring your business processes into a useful digital product. We develop web applications around your operational requirements and the people who use them.",
    offerings: ["Custom business applications", "Admin dashboards", "Workflow applications", "API integrations", "Data-driven applications"],
    image: "/images/iv-11.jpg",
    imageAlt: "Planning a custom digital product",
    imageLabel: "Technology made around your way of working",
  },
  {
    id: "ui-ux-design",
    number: "05",
    title: "UI/UX design",
    description:
      "Design intuitive digital experiences that make products easier to understand, navigate, and use. Each decision starts with the people on the other side of the screen.",
    offerings: ["User research", "Wireframes", "Interactive prototypes", "Interface design", "Usability improvements"],
    image: "/images/iv-13.jpg",
    imageAlt: "Designing a clear and approachable interface",
    imageLabel: "Clarity at every interaction",
  },
  {
    id: "maintenance",
    number: "06",
    title: "Website maintenance & support",
    description:
      "Keep your website updated, reliable, and ready to support your business as it grows, with practical ongoing care from a team that understands how it was built.",
    offerings: ["Content updates", "Bug fixes", "Performance improvements", "Security and dependency updates", "Technical support"],
    image: "/images/iv-15.jpg",
    imageAlt: "Ongoing care for a digital product",
    imageLabel: "Support for what comes after launch",
  },
];

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `${SITE.name} services`,
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      "@id": absoluteUrl(`/services#${service.id}`),
      name: service.title,
      serviceType: service.title,
      description: service.description,
      url: absoluteUrl(`/services#${service.id}`),
      image: absoluteUrl(service.image),
      provider: { "@id": ORGANIZATION_ID },
      areaServed: [
        { "@type": "City", name: "Bengaluru" },
        { "@type": "Country", name: "India" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: service.title,
        itemListElement: service.offerings.map((offering) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: offering },
        })),
      },
    },
  })),
};

export default function ServicesPage() {
  return (
    <main className={styles.services}>
      <JsonLd
        data={[
          webPageSchema({ name: "Web design, development & eCommerce services", description: SERVICES_DESCRIPTION, path: "/services" }),
          breadcrumbSchema([{ name: "Services", path: "/services" }]),
          servicesSchema,
        ]}
      />
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Services · Innoventies</p>
          <h1>Digital services designed to move your business <em>forward.</em></h1>
          <div className={styles.heroFooter}>
            <p>
              From distinctive brand identities to modern websites and custom digital solutions,
              we help turn ideas into useful experiences.
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.roundLink} href="/contact">
                <span>Discuss your project</span>
                <span aria-hidden="true"><ArrowUpRight size={15} strokeWidth={1.4} /></span>
              </Link>
              <a className={styles.textLink} href="#what-we-do">
                Explore services <ArrowDown aria-hidden="true" size={14} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.intro} id="what-we-do">
        <div>
          <p className={styles.eyebrow}>What we do</p>
          <h2>Good digital work starts with understanding what matters.</h2>
        </div>
        <p className={styles.introCopy}>
          We combine creative thinking, thoughtful design, and modern technology to help businesses
          build their identity, connect with customers, and grow in the digital world. Bring us a
          particular challenge or a bigger idea; we will find a useful place to begin.
        </p>
      </section>

      <nav className={styles.serviceIndex} aria-label="Services on this page">
        {services.map((service) => (
          <a key={service.id} href={`#${service.id}`}>
            <span>{service.number}</span>{service.title}<ArrowUpRight aria-hidden="true" size={14} />
          </a>
        ))}
      </nav>

      <section className={styles.serviceList} aria-label="Our services">
        {services.map((service, index) => (
          <article className={`${styles.service} ${index % 2 ? styles.reverse : ""}`} id={service.id} key={service.id}>
            <div className={styles.serviceVisual}>
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(max-width: 760px) 100vw, 48vw"
              />
              <span className={styles.imageCaption}>{service.imageLabel}</span>
            </div>
            <div className={styles.serviceCopy}>
              <p className={styles.serviceNumber}>{service.number} <span>— Service</span></p>
              <h2>{service.title}</h2>
              <p className={styles.description}>{service.description}</p>
              <ul className={styles.offerings}>
                {service.offerings.map((offering) => <li key={offering}>{offering}</li>)}
              </ul>
              <Link className={styles.serviceLink} href={`/contact?service=${encodeURIComponent(service.title)}`}>
                Talk about this service <ArrowRight aria-hidden="true" size={15} strokeWidth={1.5} />
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className={styles.closing}>
        <div className={styles.closingImage}>
          <Image src="/images/iv-14.jpg" alt="A calm, collaborative creative workspace" fill sizes="(max-width: 760px) 100vw, 48vw" />
        </div>
        <div className={styles.closingContent}>
          <p className={styles.eyebrow}>Have a project in mind?</p>
          <h2>Let&apos;s find the right way to bring it to life.</h2>
          <p>Tell us what you are working toward. We&apos;ll start with a conversation about your goals and the right next step.</p>
          <Link className={styles.roundLink} href="/contact">
            <span>Let&apos;s talk</span>
            <span aria-hidden="true"><ArrowUpRight size={15} strokeWidth={1.4} /></span>
          </Link>
        </div>
      </section>
    </main>
  );
}
