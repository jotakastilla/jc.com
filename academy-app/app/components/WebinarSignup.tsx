"use client";

import { FormEvent, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase/client";
import styles from "../WebinarHome.module.css";
import { markWebinarRegistration } from "./WebinarPixel";

const interests = [
  ["audio", "Música, efectos y edición de audio"],
  ["voz", "Voces, locución y doblaje"],
  ["video", "Imagen y vídeo con IA"],
  ["workflow", "Agentes y automatización"],
  ["todo", "Un poco de todo"],
  ["otro", "Otro"],
];


// Keep attribution limited to campaign labels and known referring services.
// Never store a full referrer URL or any query parameter other than these labels.
function campaignLabel(value: string | null) {
  const clean = value?.trim().toLowerCase();
  return clean && /^[a-z0-9][a-z0-9._-]{0,79}$/.test(clean) ? clean : null;
}

function webinarAttribution() {
  const params = new URLSearchParams(window.location.search);
  let source = campaignLabel(params.get("utm_source"));
  if (!source && document.referrer) {
    try {
      const host = new URL(document.referrer).hostname.toLowerCase();
      const matches = (domain: string) => host === domain || host.endsWith("." + domain);
      if (matches("linkedin.com") || matches("lnkd.in")) source = "linkedin";
      else if (matches("instagram.com")) source = "instagram";
      else if (matches("facebook.com") || matches("fb.com")) source = "facebook";
      else if (matches("vocolia.com")) source = "vocolia";
      else if (matches("localreset.com") && host !== window.location.hostname) source = "localreset";
      else if (matches("youtube.com") || matches("youtu.be")) source = "youtube";
      else if (matches("google.com") || matches("google.es")) source = "google";
    } catch { /* Missing or invalid referrer is unattributed. */ }
  }
  return {
    utm_source: source,
    utm_medium: campaignLabel(params.get("utm_medium")),
    utm_campaign: campaignLabel(params.get("utm_campaign")),
    utm_content: campaignLabel(params.get("utm_content")),
  };
}

export function WebinarSignup() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    setError("");
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim().toLowerCase();
    const interest = String(data.get("interest") ?? "");
    const consent = data.get("webinar_consent") === "on";
    if (!name || !email || !consent || String(data.get("website") ?? "")) {
      setError("Revisa tus datos e inténtalo de nuevo.");
      return;
    }
    if (!supabase || !isSupabaseConfigured) {
      setError("El registro no está disponible en este momento. Escríbenos a info@localreset.com.");
      return;
    }
    setLoading(true);
    try {
      const { error: insertError } = await supabase.from("webinar_registrations").insert({
        name, email, interest: interests.some(([value]) => value === interest) ? interest : null,
        webinar_consent: consent, course_updates: data.get("course_updates") === "on",
        ...webinarAttribution(),
      });
      if (insertError) {
        setError("No hemos podido guardar tu inscripción. Inténtalo de nuevo o escríbenos a info@localreset.com.");
        return;
      }
      markWebinarRegistration();
      setSuccess(true);
      try { window.localStorage.setItem("local-reset-webinar-access", "1"); window.location.assign("/webinar"); } catch { /* The confirmation below still provides an access link. */ }
    } catch {
      setError("No hemos podido conectar. Comprueba tu conexión e inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  if (success) return <div className={styles.success} role="status"><span>✓ INSCRIPCIÓN RECIBIDA</span><h3>¡Ya estás en la lista!</h3><p>Tu inscripción está guardada. Ya puedes ver el webinar completo.</p><a className="btn" href="https://youtu.be/ZENOMZoZJL8" target="_blank" rel="noreferrer">Ver webinar gratuito →</a></div>;

  return (
    <form className={styles.form} onSubmit={submit}>
      <label>Nombre<input name="name" autoComplete="given-name" placeholder="Tu nombre" maxLength={120} required /></label>
      <label>Correo electrónico<input name="email" type="email" autoComplete="email" placeholder="tu@email.com" maxLength={254} required /></label>
      <label>¿Qué te interesa aprender? <span>(opcional)</span><select name="interest" defaultValue=""><option value="">Elige una opción</option>{interests.map(([value, name]) => <option key={value} value={value}>{name}</option>)}</select></label>
      <div className={styles.honeypot} aria-hidden="true"><label>Deja este campo vacío<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label className={styles.check}><input name="webinar_consent" type="checkbox" required /><span>Acepto que Local Reset gestione mis datos para darme acceso al webinar. He leído la <a href="https://www.localreset.com/politica-de-privacidad.html" target="_blank" rel="noreferrer">política de privacidad</a>.</span></label>
      <label className={styles.check}><input name="course_updates" type="checkbox" /><span>También quiero recibir información sobre la formación de enero.</span></label>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <button type="submit" disabled={loading}>{loading ? "Guardando inscripción…" : "Ver webinar gratis"} <span aria-hidden="true">↗</span></button>
      <p className={styles.formNote}>Sin contraseña, sin pago y sin compromiso. Registramos el canal de procedencia, cuando está disponible, para medir la difusión. <a href="/webinar">Ya me he inscrito</a></p>
    </form>
  );
}
