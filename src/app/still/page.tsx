import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./still.module.css";

const source = "https://github.com/viciousbuilders/still";
const release = `${source}/releases/download/v0.3.2/Still-0.3.2-universal.dmg`;

export const metadata: Metadata = {
  title: "Still | Block distracting websites on your Mac",
  description:
    "A free, open-source Mac focus timer and website blocker. Organize block groups, automate study breaks with one approval, and grow a virtual garden.",
  alternates: { canonical: "https://viciousbuilders.com/still" },
  openGraph: {
    title: "Still | Block distracting websites on your Mac",
    description: "Block groups, focus cycles, and a small virtual garden, right in your Mac’s menu bar.",
    url: "https://viciousbuilders.com/still",
    images: [{ url: "https://viciousbuilders.com/still/icon.png", width: 512, height: 512, alt: "Still’s green leaf icon" }],
  },
};

export default function StillPage() {
  return (
    <div className={styles.page}>
      <header className={styles.nav}>
        <Link href="/apps">← All apps</Link>
        <a href={source}>Source code ↗</a>
      </header>

      <main className={styles.main}>
        <div className={styles.copy}>
          <div className={styles.lockup}>
            <Image src="/still/icon.png" alt="" width={64} height={64} sizes="64px" className={styles.logo} />
            <span>still</span>
          </div>
          <h1>A little less distraction.</h1>
          <p className={styles.description}>
            Block distracting websites, take regular breaks, and grow
            a little garden as you focus.
          </p>
          <div className={styles.actions}>
            <a href={release} aria-describedby="still-requirements" className={styles.primary}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M5 16v5h14v-5" /></svg>
              Download for Mac
            </a>
            <p id="still-requirements" className={styles.requirements}>
              v0.3.2 · Apple-notarized<br />
              macOS 13+ · Apple silicon &amp; Intel
            </p>
          </div>
          <a href={`${source}#readme`} className={styles.guide}>Setup &amp; usage guide ↗</a>
        </div>

        <figure className={styles.preview}>
          <Image
            src="/still/focus.png"
            alt="Still’s Focus panel with the Study group, 25/5 focus and break durations, four rounds, and progress toward a virtual tree."
            width={800}
            height={1240}
            preload
            sizes="(min-width: 900px) 380px, (min-width: 460px) 360px, calc(100vw - 48px)"
          />
        </figure>
      </main>

      <footer className={styles.footer}>
        <p>Free and open source.</p>
        <p className={styles.signature}>
          <span>Made with</span>
          <span className="footer-heart" aria-hidden="true" />
          <span className="sr-only">love</span>
          <span>by</span>
          <Link href="/">viciousbuilders</Link>
        </p>
      </footer>
    </div>
  );
}
