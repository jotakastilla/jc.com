import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { AccountNav } from "./components/AccountNav";
import { Footer } from "./components/Footer";
import { WebinarSignup } from "./components/WebinarSignup";
import styles from "./WebinarHome.module.css";

export const metadata: Metadata = {
  title: { absolute: "Curso de IA para audio y vídeo online | Local Reset Academy" },
  description: "Formación práctica en inteligencia artificial para audio, vídeo, locución y producción audiovisual. Accede al webinar gratuito con Jonathan Castilla y descubre el curso online de enero de 2027.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "es_ES", url: "https://academy.localreset.com/", siteName: "Local Reset Academy", title: "Formación en IA para audio y vídeo | Local Reset Academy", description: "Webinar gratuito con Jonathan Castilla. Descubre la formación online de enero de 2027." },
  twitter: { card: "summary_large_image", title: "Formación en IA para audio y vídeo", description: "Webinar gratuito con Jonathan Castilla. Formación online en enero de 2027." },
};

export default function Home() {
  const resource = { "@context": "https://schema.org", "@type": "LearningResource", name: "IA aplicada al audio y vídeo: una nueva forma de producir", description: "Webinar gratuito de introducción práctica a la inteligencia artificial en la producción sonora y audiovisual.", url: "https://academy.localreset.com/", learningResourceType: "Webinar", inLanguage: "es", isAccessibleForFree: true, duration: "PT20M33S", creator: { "@type": "Person", name: "Jonathan Castilla" }, provider: { "@type": "Organization", name: "Local Reset Academy", url: "https://academy.localreset.com/" } };
  return (
    <main className={`shell ${styles.home}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(resource) }} />
      <nav className={styles.nav}>
        <Link className="brand" href="/">LOCAL RESET <i>ACADEMY</i></Link>
        <span><Link href="/areas">Biblioteca</Link><Link href="#formacion">Formación</Link><Link className={styles.navCta} href="#inscripcion">Webinar gratuito</Link><AccountNav /></span>
      </nav>
      <section id="webinar" className={styles.hero}>
        <div className={styles.intro}>
          <div className={styles.eyebrow}><span /> WEBINAR GRATUITO · ONLINE</div>
          <h1>Aprende a producir <strong>audio y vídeo con IA.</strong></h1>
          <p>Descubre cómo aplicar la inteligencia artificial a la producción sonora y audiovisual: voz, música, edición, imagen y vídeo. Una formación pensada para profesionales y creadores que quieren producir mejor sin perder su criterio creativo.</p>
          <Link href="#inscripcion" className={styles.mobileCta}>Apuntarme gratis ↗</Link>
          <div className={styles.host}><span>CON</span><b>Jonathan Castilla</b><span>Diseñador sonoro y productor audiovisual · Local Reset Studios</span></div>
          <Link href="#inscripcion" className={styles.cover} aria-label="Ver el webinar gratuito: completa primero el registro">
            <Image src="/images/studio/jonathan-webinar-ia.webp" alt="Jonathan Castilla presentando el webinar de inteligencia artificial para audio y vídeo en Local Reset Studios" fill sizes="(max-width: 760px) 100vw, 55vw" priority />
            <span className={styles.heroPlay} aria-hidden="true">▶</span><div className={styles.coverLabel}><span>WEBINAR GRATUITO · 20 MIN</span><b>Ver el vídeo completo</b></div>
          </Link>
        </div>
        <aside id="inscripcion" className={styles.signup} aria-labelledby="signup-title">
          <small>ACCESO GRATUITO</small>
          <h2 id="signup-title">Quiero ver<br />el webinar.</h2>
          <p>Déjanos tus datos y accede ahora al webinar completo de 20 minutos. Puedes verlo a tu ritmo, gratis.</p>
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
          <h2>Curso de IA para audio y vídeo: <strong>enero 2027.</strong></h2>
          <p>En enero llega nuestra formación online en IA aplicada al audio y vídeo: lecciones grabadas, ejemplos reales y recursos para aprender a tu ritmo.</p>
          <p>También estamos valorando una jornada intensiva de práctica en directo, con opción presencial en Local Reset Studios y participación online. Pronto anunciaremos el programa, fechas y condiciones.</p>
          <Link className={styles.secondaryCta} href="#inscripcion">Acceder al webinar gratuito <span aria-hidden="true">↗</span></Link>
        </div>
        <div className={styles.januaryImage}><Image src="/images/studio/rodaje-entrevista.png" alt="Rodaje de una entrevista en Local Reset Studios" fill sizes="(max-width: 760px) 100vw, 45vw" /></div>
      </section>

      <section className={styles.topics} aria-labelledby="questions-title">
        <h2 id="questions-title">Preguntas sobre la formación en IA</h2>
        <div className={styles.faqGrid}>
          <details><summary>¿A quién va dirigida?</summary><p>A profesionales del sonido, locutores, productores, podcasters, editores de vídeo y creadores de contenido que quieren entender cómo incorporar la IA a su trabajo.</p></details>
          <details><summary>¿El webinar es gratuito?</summary><p>Sí. Puedes ver los 20 minutos completos al registrarte con tu nombre y correo, sin tarjeta ni contraseña.</p></details>
          <details><summary>¿Cómo será la formación de enero?</summary><p>Estamos preparando formación online con vídeos grabados y ejemplos prácticos. También valoramos una jornada en directo con participación online y presencial en Madrid. El programa y las fechas se anunciarán cuando estén definidos.</p></details>
          <details><summary>¿Cuánto costará el curso completo?</summary><p>El precio aún no está definido. Puedes indicar en el registro que quieres recibir información cuando anunciemos las condiciones.</p></details>
        </div>
      </section>

      <section id="academy" className={styles.library}>
        <div id="biblioteca"><h2>Explora Academy</h2><p>Los recursos y guías que ya hemos publicado siguen disponibles.</p></div>
        <Link href="/areas">Ver biblioteca →</Link>
      </section>
      <Footer />
    </main>
  );
}
