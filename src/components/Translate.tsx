import React, { useCallback, useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    google?: any;
    googleTranslateElementInit?: () => void;
  }
}

type Lang = "en" | "sw";
const KEY = "nikadi-lang";

/**
 * EN | SW switch. The site is written in English only; Swahili is produced by Google Translate.
 * Google's script is downloaded only when Swahili is chosen (or was chosen on a previous visit).
 */
export default function Translate() {
  const [lang, setLang] = useState<Lang>("en");
  const loading = useRef<Promise<HTMLSelectElement> | null>(null);

  const getCombo = useCallback((): Promise<HTMLSelectElement> => {
    if (loading.current) return loading.current;
    loading.current = new Promise((resolve) => {
      window.googleTranslateElementInit = () => {
        const g = window.google?.translate;
        if (!g) return;
        new g.TranslateElement(
          { pageLanguage: "en", includedLanguages: "en,sw", autoDisplay: false },
          "google_translate_element"
        );
        const t = window.setInterval(() => {
          const c = document.querySelector<HTMLSelectElement>("#google_translate_element select.goog-te-combo");
          if (c) {
            window.clearInterval(t);
            window.setTimeout(() => resolve(c), 600); // let Google attach its listener
          }
        }, 80);
      };
      const s = document.createElement("script");
      s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      s.async = true;
      document.body.appendChild(s);
    });
    return loading.current;
  }, []);

  const apply = useCallback(
    async (next: Lang) => {
      const combo = await getCombo();
      const fire = (v: string) => {
        combo.value = v;
        combo.dispatchEvent(new Event("change", { bubbles: true }));
      };
      // "sw" is pre-selected in Google's list, so it ignores a first "sw"; step through "en" to make it register.
      if (next === "sw") {
        fire("en");
        await new Promise((r) => window.setTimeout(r, 300));
      }
      fire(next);
    },
    [getCombo]
  );

  const choose = (next: Lang) => {
    if (next === lang) return;
    setLang(next);
    try { localStorage.setItem(KEY, next); } catch { /* private mode */ }
    document.documentElement.lang = next;
    window.dispatchEvent(new CustomEvent("nikadi:lang", { detail: next }));
    apply(next);
  };

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(KEY); } catch { /* ignore */ }
    if (saved === "sw") {
      setLang("sw");
      document.documentElement.lang = "sw";
      apply("sw");
    }
  }, [apply]);

  return (
    <div className="langswitch notranslate" translate="no" role="group" aria-label="Language">
      <button type="button" className={lang === "en" ? "is-on" : ""} aria-pressed={lang === "en"} onClick={() => choose("en")} title="English">
        EN
      </button>
      <button type="button" className={lang === "sw" ? "is-on" : ""} aria-pressed={lang === "sw"} onClick={() => choose("sw")} title="Kiswahili">
        SW
      </button>
      <div id="google_translate_element" className="langswitch__host" />
    </div>
  );
}
