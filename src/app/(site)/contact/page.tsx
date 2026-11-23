import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin, Mail, Phone } from "lucide-react";
import { SITE, SOCIAL_LINKS } from "@/constants/site";
import { InstagramIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import ContactInquiryForm from "@/components/forms/ContactInquiryForm";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";
import styles from "./ContactPage.module.css";

const CONTACT_DESCRIPTION = `Contact ${SITE.name} in Electronic City, Bengaluru to discuss your website, eCommerce store, UI/UX design, or custom web application project.`;

export const metadata = pageMetadata({ title: "Contact Us", description: CONTACT_DESCRIPTION, path: "/contact" });

type ContactPageProps = {
  searchParams: Promise<{ service?: string | string[] }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const query = await searchParams;
  const initialService = Array.isArray(query.service) ? query.service[0] : query.service;

  return (
    <main className={styles.contactPage}>
      <JsonLd
        data={[
          webPageSchema({ type: "ContactPage", name: `Contact ${SITE.name}`, description: CONTACT_DESCRIPTION, path: "/contact" }),
          breadcrumbSchema([{ name: "Contact", path: "/contact" }]),
        ]}
      />
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Get in touch</p>
            <h1>Let&apos;s build something <em>meaningful</em> together.</h1>
            <p className={styles.heroDescription}>
              Have an idea for a new website, an online store, or a digital solution? Tell us what you have in mind, and let&apos;s explore how Innoventies can help shape it into a thoughtful experience.
            </p>
            <a className={styles.scrollLink} href="#contact-form">
              <span>Tell us about your project</span><span aria-hidden="true"><ArrowDown size={15} /></span>
            </a>
            <div className={styles.heroNote}><span>Based in</span><strong>Bengaluru, India</strong></div>
          </div>
        </div>
        <div className={styles.heroMedia}>
          <Image
            src="/images/contact-call.jpg"
            alt="A woman at her desk talking on the phone in a bright, creative office"
            fill
            priority
            quality={90}
            sizes="(max-width: 680px) 190vw, (max-width: 1000px) 100vw, 1300px"
          />
          <div className={styles.heroAside}>
            <span className={styles.asideIndex}>01 / 02</span>
            <p>Good work begins with a good conversation. Share a few details and we&apos;ll take it from there.</p>
          </div>
        </div>
      </section>

      <section className={styles.enquirySection} id="contact-form">
        <div className={styles.enquiryInner}>
          <aside className={styles.contactColumn}>
            <p className={styles.eyebrow}>Start a conversation</p>
            <h2>We&apos;re here to <em>listen.</em></h2>
            <p className={styles.contactIntro}>Whether you have a detailed brief or are still shaping an idea, get in touch in the way that works for you.</p>

            <div className={styles.contactDetails}>
              <a className={styles.detailRow} href={`mailto:${SITE.email}`}>
                <span className={styles.detailIcon}><Mail size={17} strokeWidth={1.5} /></span>
                <span><small>Email us</small><strong>{SITE.email}</strong><span className={styles.detailDescription}>Send project requirements or questions.</span></span>
                <ArrowUpRight className={styles.detailArrow} size={15} aria-hidden="true" />
              </a>
              <a className={styles.detailRow} href={`tel:${SITE.phone.replace(/\s/g, "")}`}>
                <span className={styles.detailIcon}><Phone size={17} strokeWidth={1.5} /></span>
                <span><small>Call us</small><strong>{SITE.phone}</strong><span className={styles.detailDescription}>Talk through your website or digital project.</span></span>
                <ArrowUpRight className={styles.detailArrow} size={15} aria-hidden="true" />
              </a>
              <div className={styles.detailRow}>
                <span className={styles.detailIcon}><MapPin size={17} strokeWidth={1.5} /></span>
                <span><small>Find us</small><strong>Bengaluru, India</strong><span className={styles.detailDescription}>{SITE.address}</span></span>
              </div>
            </div>

            <div className={styles.socialRow}>
              <span>Follow along</span>
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.platform === "instagram" ? InstagramIcon : LinkedInIcon;
                return <a href={social.href} key={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}><Icon className="h-4 w-4" /></a>;
              })}
            </div>
          </aside>

          <div className={styles.formColumn}>
            <div className={styles.formHeading}>
              <div><p className={styles.eyebrow}>Project enquiries</p><h2>Tell us about your project.</h2></div>
              <span>02 / 02</span>
            </div>
            <p className={styles.formIntro}>Share your goals, preferred features, and timing. The more you can tell us, the better we can understand what you need.</p>
            <ContactInquiryForm initialService={initialService} />
          </div>
        </div>
      </section>

      <section className={styles.closing}>
        <div className={styles.closingInner}>
          <div><p className={styles.eyebrow}>Not sure where to start?</p><h2>Every project starts with a <em>conversation.</em></h2></div>
          <p>Tell us about your idea. We can talk through the requirements, possible solutions, and the next steps together.</p>
          <Link href="#contact-form" className={styles.closingLink}>Start a project <span aria-hidden="true"><ArrowUpRight size={16} /></span></Link>
        </div>
      </section>
    </main>
  );
}
