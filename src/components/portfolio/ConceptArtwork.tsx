import type { ConceptProject } from "@/content/projects";
import styles from "./ConceptArtwork.module.css";

type ConceptArtworkProps = Pick<ConceptProject, "artworkLabel" | "artworkHeading" | "theme">;

function ThemeVisual({ theme }: { theme: ConceptProject["theme"] }) {
  switch (theme) {
    case "website":
      return (
        <div className={styles.visual}>
          <span className={styles.orb} />
          <span className={styles.floatCard}>
            <i className={styles.avatar} />
            <i /><i />
          </span>
        </div>
      );
    case "commerce":
      return (
        <div className={`${styles.visual} ${styles.products}`}>
          {[0, 1, 2, 3].map((item) => (
            <span className={styles.product} key={item}>
              <i className={styles.productImage} />
              <i /><i />
            </span>
          ))}
        </div>
      );
    case "restaurant":
      return (
        <div className={styles.visual}>
          <span className={styles.arch} />
          <span className={styles.plate} />
        </div>
      );
    case "portfolio":
      return (
        <div className={`${styles.visual} ${styles.gallery}`}>
          <span /><span /><span />
        </div>
      );
    case "branding":
      return (
        <div className={`${styles.visual} ${styles.brandBoard}`}>
          <span className={styles.glyph}>Aa</span>
          <span className={styles.swatches}>
            <i /><i /><i />
          </span>
        </div>
      );
    default:
      return null;
  }
}

export default function ConceptArtwork({ artworkLabel, artworkHeading, theme }: ConceptArtworkProps) {
  return (
    <div className={styles.artwork} data-theme={theme} aria-hidden="true">
      <div className={styles.browser}>
        <span className={styles.dots}>
          <i /><i /><i />
        </span>
        <span className={styles.url}>innoventies.com/concepts</span>
      </div>

      {theme === "application" ? (
        <div className={`${styles.canvas} ${styles.app}`}>
          <span className={styles.sidebar}>
            <i /><i /><i /><i />
          </span>
          <span className={styles.workspace}>
            <span className={styles.appTitle}>{artworkHeading.replace("\n", " ")}</span>
            <span className={styles.stats}>
              <i /><i /><i />
            </span>
            <span className={styles.chart}>
              {[42, 64, 50, 82, 58, 92, 70].map((height, index) => (
                <i key={index} style={{ height: `${height}%` }} />
              ))}
            </span>
          </span>
        </div>
      ) : (
        <div className={styles.canvas}>
          <div className={styles.copy}>
            <p className={styles.label}>{artworkLabel}</p>
            <p className={styles.heading}>{artworkHeading}</p>
            <span className={styles.lines}>
              <i /><i />
            </span>
            <span className={styles.button}>Explore</span>
          </div>
          <ThemeVisual theme={theme} />
        </div>
      )}
    </div>
  );
}
