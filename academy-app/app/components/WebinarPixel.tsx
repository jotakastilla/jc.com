"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./WebinarPixel.module.css";

const PIXEL_ID = "1707786510848558";
const CONSENT_KEY = "local-reset-academy-meta-consent-v1";
const REGISTRATION_KEY = "local-reset-academy-meta-webinar-complete";
const CONSENT_DURATION = 180 * 24 * 60 * 60 * 1000;

type Choice = "granted" | "denied";
type Pixel = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[][];
  push?: Pixel;
  loaded?: boolean;
  version?: string;
};
type PixelWindow = Window & { fbq?: Pixel; _fbq?: Pixel };
let initialized = false;

function onProduction() {
  return typeof window !== "undefined" && window.location.hostname === "academy.localreset.com";
}

function readChoice(): Choice | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw) as { choice: Choice; expires: number };
    return saved.expires > Date.now() && (saved.choice === "granted" || saved.choice === "denied") ? saved.choice : null;
  } catch {
    return null;
  }
}

function startPixel(): Pixel | undefined {
  if (!onProduction() || readChoice() !== "granted") return;
  const w = window as PixelWindow;
  if (!w.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod.apply(fbq, args);
      else fbq.queue?.push(args);
    } as Pixel;
    fbq.queue = [];
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    w.fbq = fbq;
    if (!w._fbq) w._fbq = fbq;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }
  const fbq = w.fbq;
  fbq("consent", "grant");
  if (!initialized) {
    // Limit this dataset to explicitly implemented events; no automatic matching.
    fbq("set", "autoConfig", false, PIXEL_ID);
    fbq("init", PIXEL_ID);
    initialized = true;
  }
  return fbq;
}

function stopPixel() {
  if (!onProduction()) return;
  (window as PixelWindow).fbq?.("consent", "revoke");
  try { window.sessionStorage.removeItem(REGISTRATION_KEY); } catch { /* Optional storage. */ }
  for (const cookie of ["_fbp", "_fbc"]) {
    for (const domain of ["", "; domain=academy.localreset.com"]) {
      document.cookie = `${cookie}=; Max-Age=0; path=/${domain}; SameSite=Lax; Secure`;
    }
  }
}

// Called only after Supabase has successfully saved the real webinar signup.
// The event is delivered on /webinar, after the existing full-page redirect.
export function markWebinarRegistration() {
  if (!onProduction() || readChoice() !== "granted") return;
  try { window.sessionStorage.setItem(REGISTRATION_KEY, "1"); } catch { /* Registration must never depend on tracking. */ }
}

export function WebinarPixel({ watch = false }: { watch?: boolean }) {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [ready, setReady] = useState(false);
  const [editing, setEditing] = useState(false);
  const pageViewSent = useRef(false);

  const activate = useCallback(() => {
    try {
      if (readChoice() !== "granted") return;
      if (watch) {
        if (window.sessionStorage.getItem(REGISTRATION_KEY) !== "1") return;
        const pixel = startPixel();
        if (!pixel) return;
        window.sessionStorage.removeItem(REGISTRATION_KEY);
        pixel("trackSingle", PIXEL_ID, "CompleteRegistration");
      } else if (!pageViewSent.current) {
        const pixel = startPixel();
        if (!pixel) return;
        pageViewSent.current = true;
        pixel("trackSingle", PIXEL_ID, "PageView");
      } else {
        startPixel();
      }
    } catch { /* Advertising must never interrupt registration or playback. */ }
  }, [watch]);

  useEffect(() => {
    function sync() {
      const current = readChoice();
      setChoice(current);
      setReady(true);
      if (current === "granted") activate();
      else if (current === "denied") { try { stopPixel(); } catch { /* Optional tracking. */ } }
    }
    sync();
    function onStorage(event: StorageEvent) {
      if (event.key === CONSENT_KEY || event.key === null) sync();
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [activate]);

  function choose(next: Choice) {
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify({ choice: next, expires: Date.now() + CONSENT_DURATION }));
    } catch {
      // If the preference cannot be stored, do not load marketing tracking.
      next = "denied";
    }
    setChoice(next);
    setEditing(false);
    if (next === "granted") activate();
    else {
      try { stopPixel(); } catch { /* Optional tracking. */ }
    }
  }

  if (!ready) return null;
  return (
    <>
      <div className={styles.preferences}>
        <button type="button" onClick={() => setEditing(true)}>Preferencias de cookies</button>
      </div>
      {(editing || (!watch && choice === null)) && (
        <section className={styles.banner} aria-label="Preferencias de cookies">
          <h2>Cookies de publicidad</h2>
          <p>Con tu permiso, usamos el píxel de Meta para medir visitas y registros de nuestras campañas. Es opcional y no afecta al acceso al webinar. No enviamos tu nombre, correo ni respuestas del formulario a Meta.</p>
          <p><a href="https://www.localreset.com/politica-de-privacidad.html" target="_blank" rel="noreferrer">Política de privacidad</a> · <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noreferrer">Privacidad de Meta</a></p>
          <div className={styles.actions}>
            <button type="button" onClick={() => choose("denied")}>Rechazar publicidad</button>
            <button type="button" onClick={() => choose("granted")}>Aceptar publicidad</button>
          </div>
        </section>
      )}
    </>
  );
}
