import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guías de audio, vídeo, podcast e IA",
  description: "Explora los recursos y guías de Local Reset Academy para aprender producción sonora, locución, vídeo, podcast e inteligencia artificial.",
  alternates: { canonical: "/areas" },
};
import styles from "./AreasPage.module.css";
import { learningAreas, lessons, lessonArea } from "@/lib/content";

export default function AreasPage() {
  return <main className="shell"><nav><Link className="brand" href="/">LOCAL RESET <i>ACADEMY</i></Link><span><Link href="/rutas">Rutas</Link><Link href="/empresas">Empresas</Link><Link href="/#inscripcion">Webinar gratuito</Link><Link href="/perfil">Mi perfil</Link></span></nav><section className="areasPage"><small>ÁREAS FORMATIVAS</small><h1>Todo lo que necesitas<br />para <b>crear mejor.</b></h1><p>Aprende el proceso completo de crear contenido profesional. El podcast es una parte importante de Local Reset, pero no el único punto de partida.</p><div className="areaGrid">{learningAreas.map((area) => { const content = lessons.filter((lesson) => lessonArea(lesson.slug) === area.slug); return <section id={area.slug} key={area.slug}><small>{area.name.toUpperCase()}</small><h2>{area.name}</h2><p>{area.description}</p>{area.slug === "redes" ? <div className={styles.reels}><div className={styles.phone}><div className={styles.island} /><video autoPlay loop muted playsInline aria-label="Vídeo de ejemplo para contenido vertical"><source src="/video/carrusel/entrevista-3.mp4" type="video/mp4" /></video><span>LOCAL RESET · REELS</span></div><a href="https://www.youtube.com/playlist?list=PLw31BxQmq8jxWE_fcOZkZH3i3ywMzBih-" target="_blank" rel="noreferrer">Ver playlist completa <b>↗</b></a></div> : content.length ? <ul>{content.map((lesson) => <li key={lesson.slug}><Link href={`/contenidos/${lesson.slug}`}>{lesson.title} <span>FREE →</span></Link></li>)}</ul> : <p className="comingSoon">Estamos preparando los primeros contenidos de esta área.</p>}</section>; })}</div></section><section className="premiumTeaser"><small>HERRAMIENTA FREE</small><h2>Valida tu idea de <b>podcast.</b></h2><p>Responde tres preguntas y recibe un primer diagnóstico antes de ponerte a grabar.</p><Link className="btn" href="/validador-idea-podcast">Probar el asistente →</Link></section></main>;
}
