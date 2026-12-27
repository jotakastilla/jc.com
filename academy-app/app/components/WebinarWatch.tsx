"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "../WebinarHome.module.css";
import { AcademyCatalog } from "./AcademyCatalog";

const VIDEO = "ZENOMZoZJL8";

export function WebinarWatch() {
  const [access, setAccess] = useState<boolean | null>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    try { setAccess(localStorage.getItem("local-reset-webinar-access") === "1"); }
    catch { setAccess(false); }
  }, []);

  if (access === null) return <p className={styles.watchNotice}>Preparando el acceso al webinar…</p>;
  if (!access) return <section className={styles.watchEmpty}><h1>Accede al webinar gratuito</h1><p>Déjanos tu nombre y correo para ver el vídeo completo.</p><Link className={styles.watchButton} href="/#inscripcion">Inscribirme gratis →</Link></section>;

  return (
    <section className={styles.watch}>
      <div className={styles.eyebrow}><span /> WEBINAR GRATUITO · LOCAL RESET ACADEMY</div>
      <h1>IA aplicada al audio y vídeo.</h1>
      <p>Con Jonathan Castilla. Disfruta del webinar a tu ritmo.</p>
      <div className={styles.watchFrame}>
        {play ? <iframe title="Webinar: IA aplicada al audio y vídeo" src={`https://www.youtube-nocookie.com/embed/${VIDEO}?autoplay=1&rel=0`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /> :
          <button type="button" className={styles.watchPlay} onClick={() => setPlay(true)} aria-label="Reproducir el webinar"><span aria-hidden="true">▶</span><b>Reproducir webinar</b><small>Al reproducir, se cargará el reproductor de YouTube.</small></button>}
      </div>
      <a className={styles.watchFallback} href={`https://youtu.be/${VIDEO}`} target="_blank" rel="noreferrer">¿Problemas de reproducción? Ver en YouTube ↗</a>
      <aside className={styles.watchCourse}>
        <div><div className={styles.eyebrow}><span /> ENERO 2027</div><h2>Esto es solo el principio.</h2><p>En enero estamos preparando una primera formación con ponencias y práctica en directo, complementada con vídeos y recursos online. Descubre a continuación los contenidos que vamos a ir incorporando a Academy.</p><p>El programa y las fechas se comunicarán cuando estén definidos.</p></div>
        <a className={styles.watchButton} href="mailto:info@localreset.com?subject=Informaci%C3%B3n%20sobre%20la%20formaci%C3%B3n%20IA%20de%20enero">Quiero información sobre el curso ↗</a>
      </aside>
      <AcademyCatalog compact />
    </section>
  );
}
