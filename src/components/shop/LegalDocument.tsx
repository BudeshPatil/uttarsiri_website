import type { LegalDocument as LegalDocumentData } from "@/content/legal";
import styles from "./LegalDocument.module.css";

export default function LegalDocument({ document }: { document: LegalDocumentData }) {
  return (
    <article className={styles.page}>
      <p className={styles.kicker}>{document.kicker}</p>
      <h1 className={`${styles.title} font-display`}>{document.title}</h1>
      <p className={styles.updated}>
        {document.updatedLabel}: {document.updated}
      </p>
      <p className={styles.intro}>{document.intro}</p>
      {document.sections.map((section) => (
        <section key={section.heading} className={styles.section}>
          <h2 className={styles.heading}>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}
          {section.bullets ? (
            <ul className={styles.list}>
              {section.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </article>
  );
}
