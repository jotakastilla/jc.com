import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { AccountNav } from "./components/AccountNav";
import { Footer } from "./components/Footer";
import { WebinarSignup } from "./components/WebinarSignup";
import styles from "./WebinarHome.module.css";

export const metadata: Metadata = {
  title: "Webinar gratuito: IA aplicada al audio y vídeo",
  description: "Descubre cómo aplicar la inteligencia artificial a la producción sonora y audiovisual. Apúntate gratis y conoce la nueva formación de Local Reset Academy prevista para enero de 2027.",
  alternates: { canonical: "/" },
  openGraph: { title: "IA aplicada al audio y vídeo | Local Reset Academy", description: "Webinar gratuito con Jonathan Castilla. Nueva formación práctica en enero de 2027." },
};

export default function Home() {
  return (
    <main className={`shell ${styles.home}`}>
      <nav className={styles.nav}>
        <Link className="brand" href="/">LOCAL RESET <i>ACADEMY</i></Link>
        <span><Link href="/areas">Biblioteca</Link><Link href="#formacion">Formación</Link><Link className={styles.navCta} href="#inscripcion">Webinar gratuito</Link><AccountNav /></span>
      </nav>
      <section id="webinar" className={styles.hero}>
        <div className={styles.intro}>
          <div className={styles.eyebrow}><span /> WEBINAR GRATUITO · ONLINE</div>
          <h1>La IA está cambiando la forma de <strong>crear audio y vídeo.</strong></h1>
          <p>Descubre cómo utilizarla para producir mejor, explorar nuevas ideas y resolver tareas reales sin perder tu criterio creativo.</p>
          <Link href="#inscripcion" className={styles.mobileCta}>Apuntarme gratis ↗</Link>
          <div className={styles.host}><span>CON</span><b>Jonathan Castilla</b><span>Diseñador sonoro y productor audiovisual · Local Reset Studios</span></div>
          <div className={styles.cover}>
            <Image src="/images/studio/grabacion-jon.jpg" alt="Jonathan Castilla, en Local Reset Studios" fill sizes="(max-width: 760px) 100vw, 55vw" priority />
            <div className={styles.coverLabel}><span>LOCAL RESET ACADEMY</span><b>De la idea al resultado.</b></div>
          </div>
        </div>
        <aside id="inscripcion" className={styles.signup} aria-labelledby="signup-title">
          <small>ACCESO GRATUITO</small>
          <h2 id="signup-title">Quiero ver<br />el webinar.</h2>
          <p>Déjanos tus datos y accede ahora al webinar completo. Puedes verlo a tu ritmo, gratis.</p>
          <WebinarSignup />
        </aside>
      </section>

      <section className={styles.topics} aria-labelledby="topics-title">
        <h2 id="topics-title">Lo que vamos a explorar</h2>
        <div className={styles.topicGrid}>
          <article><h3>Voz y sonido</h3><p>Voces, efectos sonoros, música y nuevas posibilidades para producir audio.</p></article>
          <article><h3>Imagen y vídeo</h3><p>De una idea a una pieza audiovisual, combinando herramientas de IA y edición.</p></article>
          <article><h3>Tu forma de trabajar</h3><p>Cómo incorporar estas herramientas al día a día con criterio y sin complicarte.</p></article>
        </div>
      </section>

      <section id="formacion" className={styles.january}>
        <div>
          <div className={styles.eyebrow}><span /> ENERO 2027</div>
          <h2>En enero, <strong>damos el siguiente paso.</strong></h2>
          <p>En enero llega nuestra formación online en IA aplicada al audio y vídeo: lecciones grabadas, ejemplos reales y recursos para aprender a tu ritmo.</p>
          <p>También estamos valorando una jornada intensiva de práctica en directo, con opción presencial en Local Reset Studios y participación online. Pronto anunciaremos el programa, fechas y condiciones.</p>
          <Link className={styles.secondaryCta} href="#inscripcion">Acceder al webinar gratuito <span aria-hidden="true">↗</span></Link>
        </div>
        <div className={styles.januaryImage}><Image src="/images/studio/rodaje-entrevista.png" alt="Rodaje de una entrevista en Local Reset Studios" fill sizes="(max-width: 760px) 100vw, 45vw" /></div>
      </section>

      <section id="academy" className={styles.library}>
        <div id="biblioteca"><h2>Explora Academy</h2><p>Los recursos y guías que ya hemos publicado siguen disponibles.</p></div>
        <Link href="/areas">Ver biblioteca →</Link>
      </section>
      <Footer />
    </main>
  );
}
