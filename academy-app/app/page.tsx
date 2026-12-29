import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { AccountNav } from "./components/AccountNav";
import { Footer } from "./components/Footer";
import { WebinarSignup } from "./components/WebinarSignup";
import { WebinarPixel } from "./components/WebinarPixel";
import { AcademyCatalog } from "./components/AcademyCatalog";
import styles from "./WebinarHome.module.css";

export const metadata: Metadata = {
  title: { absolute: "Formación en audio, vídeo e IA | Local Reset Academy" },
  description: "Formación práctica en inteligencia artificial, producción sonora, locución, pódcast y vídeo. Accede al webinar gratuito de IA con Jonathan Castilla.",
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
        <span><Link href="/areas">Biblioteca</Link><Link href="#catalogo">Formación</Link><Link className={styles.navCta} href="#inscripcion">Webinar gratuito</Link><AccountNav /></span>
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

      <AcademyCatalog />

      <section className={styles.topics} aria-labelledby="questions-title">
        <h2 id="questions-title">Preguntas sobre la formación en IA</h2>
        <div className={styles.faqGrid}>
          <details><summary>¿A quién va dirigida?</summary><p>A cualquier persona que quiera aprender a crear podcasts, audio, vídeo, contenido digital o incorporar la IA y la automatización a su trabajo, sin necesidad de conocimientos previos.</p></details>
          <details><summary>¿El webinar es gratuito?</summary><p>Sí. Puedes ver los 20 minutos completos al registrarte con tu nombre y correo, sin tarjeta ni contraseña.</p></details>
          <details><summary>¿Cómo puedo utilizar la inteligencia artificial en mi podcast?</summary><p>Empieza por una tarea concreta: definir el tema, organizar bloques o preparar preguntas. Usa la IA como apoyo y revisa el resultado con tus propias ideas y tu forma de hablar. Consulta la <Link href="/contenidos/ia-para-podcast">guía de IA para preparar tu podcast</Link> en la biblioteca de Academy.</p></details>
          <details><summary>¿Qué relación tiene la IA con la locución y el sonido?</summary><p>La inteligencia artificial permite explorar nuevas formas de producir voz, música, efectos y edición de audio. El webinar introduce estas posibilidades; la clonación de voz, el doblaje y otras aplicaciones forman parte de las áreas de formación que estamos preparando, no de cursos ya disponibles. Visita también los <Link href="/areas#audio">recursos de audio y locución</Link>.</p></details>
          <details><summary>¿Cómo será la formación de enero?</summary><p>Estamos preparando una primera edición con hasta cuatro horas de formación práctica en directo y material online complementario. El programa, las fechas y las modalidades se anunciarán cuando estén definidos.</p></details>
          <details><summary>¿Los contenidos del catálogo están disponibles?</summary><p>Son una muestra de lo que estamos preparando a partir de enero. El programa de la primera edición todavía no está cerrado. Puedes recibir las novedades al registrarte.</p></details>
        </div>
      </section>

      <section id="academy" className={styles.library}>
        <div id="biblioteca"><h2>Explora Academy</h2><p>Los recursos y guías que ya hemos publicado siguen disponibles.</p></div>
        <Link href="/areas">Ver biblioteca →</Link>
      </section>
      <Footer />
      <WebinarPixel />
    </main>
  );
}
