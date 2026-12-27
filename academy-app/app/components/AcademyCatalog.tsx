"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./AcademyCatalog.module.css";

const groups = [
{title:'Inteligencia artificial para crear contenido',name:'IA creativa',cards:[
['Crea una copia digital de tu propia voz','Graba una muestra de tu voz y aprende a generar locuciones sin volver al micrófono.','voz','ElevenLabs','elevenlabs'],
['Haz que un personaje digital hable por ti','Crea presentadores virtuales para explicar ideas y dar vida a tus contenidos.','avatar','HeyGen','heygen'],
['Crea música y anuncios sin saber componer','Genera acompañamientos sonoros y aprende a montar piezas de audio.','musica','Wondercraft','wondercraft'],
['Crea vídeos sin necesidad de grabar','Transforma una idea o una imagen en una secuencia de vídeo.','video','Runway','runway'],
['Traduce tus vídeos manteniendo tu voz','Adapta tus contenidos a otros idiomas con una voz digital autorizada.','doblaje','ElevenLabs','elevenlabs'],
['Elimina el ruido y mejora tus grabaciones','Aprende a recuperar la claridad de una voz con herramientas de limpieza.','edicion','Adobe Podcast','adobe']]},
{title:'Automatiza tu trabajo y tu negocio',name:'Automatización',cards:[
['Crea un asistente que atienda llamadas por ti','Configura un agente de voz que responda preguntas y recoja información.','agente','ElevenLabs','elevenlabs'],
['Haz que tus aplicaciones trabajen juntas','Conecta formularios, hojas de cálculo y correos para eliminar tareas repetitivas.','n8n','n8n','n8n'],
['Responde a tus clientes automáticamente por email','Aprende a enviar bienvenidas, newsletters y mensajes sin hacerlo uno por uno.','brevo','Brevo','brevo'],
['Crea tu propio asistente personal con IA','Adapta un asistente a tus documentos, tus tareas y tu forma de trabajar.','asistente','ChatGPT','chatgpt'],
['Crea una página web sin saber programar','Pasa de una idea a una web que puedas enseñar y utilizar.','web','v0','v0']]},
{title:'Podcast, audio y locución',name:'Podcast y audio',cards:[
['Crea tu primer podcast desde cero','Elige la idea, el formato, los micros y los pasos para publicar tu primer episodio.','hero.webp','Local Reset Studios'],
['Aprende a editar el sonido de tu podcast','Organiza pistas, corta errores y mezcla voces con un resultado profesional.','audio','Pro Tools'],
['Graba una voz que suene profesional','Descubre qué micrófono utilizar, cómo colocarlo y cómo preparar el espacio.','hero.webp','Local Reset Studios']]},
{title:'Vídeo y redes sociales',name:'Vídeo y redes',cards:[
['Graba un videopodcast con varias cámaras','Entiende la iluminación, el encuadre y la grabación multicámara.','estudio.png','Local Reset Studios'],
['Convierte un vídeo largo en contenido para redes','Detecta momentos interesantes y adapta el vídeo a formatos verticales.','reels','OpusClip','opus'],
['Prepara un vídeo para que llegue a más gente','Organiza tus ideas, planifica guiones y aprovecha una misma grabación.','estudio.png','Local Reset Studios']]}];
const studioPath: Record<string, string> = {"hero.webp": "/images/studio/jonathan-webinar-ia.webp", "estudio.png": "/images/studio/rodaje-entrevista.png"};
export function AcademyCatalog({ compact = false }: { compact?: boolean }) {
  const [filter, setFilter] = useState("Todo");
  return <section id="catalogo" className={styles.catalog} aria-labelledby="academy-catalog-title">
    <div className={styles.head}><div><small>LOCAL RESET ACADEMY</small><h2 id="academy-catalog-title">Esto es solo <strong>el principio.</strong></h2><p>Aprende a crear, producir y automatizar desde cero. El webinar es un avance de lo que estamos preparando: formación práctica para convertir tus ideas en realidad.</p></div><span className={styles.date}>A PARTIR DE ENERO 2027</span></div>
    <div className={styles.filters} aria-label="Áreas de formación">{["Todo", ...groups.map(g => g.name)].map(name => <button key={name} type="button" aria-pressed={filter === name} className={filter === name ? styles.active : ""} onClick={() => setFilter(name)}>{name}</button>)}</div>
    {groups.filter(g => filter === "Todo" || g.name === filter).map(g => <section key={g.name} className={styles.group}><h3>{g.title}</h3><div className={styles.grid}>{g.cards.map(c => <article key={c[0]} className={styles.card}>
      <div className={styles.thumb}><Image fill sizes="(max-width: 620px) 100vw, (max-width: 850px) 50vw, 33vw" src={studioPath[c[2]] ?? `/images/catalog/${c[2]}.webp`} alt={c[3] + " — ejemplo visual de la formación"} />
        <span className={styles.status}><span className={styles.lock} aria-hidden="true" />En preparación</span><span className={styles.logo}>{c[4] && c[4] !== "n8n" ? <Image width={65} height={20} src={`/images/catalog/logo-${c[4]}.webp`} alt={c[3]} /> : c[3]}</span>
      </div><div className={styles.body}><h4>{c[0]}</h4><p>{c[1]}</p></div>
    </article>)}</div></section>)}
    <p className={styles.note}>Contenidos previstos para Academy; el programa definitivo de cada curso se anunciará cuando esté cerrado. Capturas ilustrativas de herramientas de terceros, sin afiliación oficial.</p>
    <div id={compact ? undefined : "formacion"} className={styles.format}><div><small>PRIMERA EDICIÓN · ENERO 2027</small><h2>Aprende haciendo, <strong>a tu ritmo.</strong></h2><p>Estamos preparando una primera formación con ponencias, demostraciones y ejercicios en directo con Jonathan Castilla, complementada con vídeos y recursos online para seguir aprendiendo. El programa y las fechas se anunciarán próximamente.</p><Link className={styles.cta} href={compact ? "/#inscripcion" : "#inscripcion"}>Quiero recibir información ↗</Link></div><div className={styles.formatList}><div><b>Hasta 4 h</b> Formación en directo prevista</div><div><b>Online</b> Vídeos y ejemplos prácticos</div><div><b>+</b> Guías, plantillas y material descargable</div></div></div>
  </section>;
}
