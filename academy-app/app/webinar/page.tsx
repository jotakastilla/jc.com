import type { Metadata } from "next";
import Link from "next/link";
import { AccountNav } from "../components/AccountNav";
import { Footer } from "../components/Footer";
import { WebinarWatch } from "../components/WebinarWatch";
import { WebinarPixel } from "../components/WebinarPixel";
import styles from "../WebinarHome.module.css";

export const metadata: Metadata = {
  title: "Ver webinar gratuito",
  robots: { index: false, follow: false },
};

export default function WatchPage() {
  return <main className={`shell ${styles.home}`}>
    <nav className={styles.nav}><Link className="brand" href="/">LOCAL RESET <i>ACADEMY</i></Link><span><Link href="/#formacion">Formación</Link><Link href="/areas">Biblioteca</Link><AccountNav /></span></nav>
    <WebinarWatch />
    <Footer />
    <WebinarPixel watch />
  </main>;
}
