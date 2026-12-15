import React, { useRef, useState } from "react";
import { Languages } from "lucide-react";

declare global {
  interface Window {
    google?: any;
    googleTranslateElementInit?: () => void;
  }
}

/**
 * Google Translate. The site itself is English only; visitors translate it with Google.
 * Google's script is downloaded only the first time the button is clicked.
 */
export default function Translate() {
  const [open, setOpen] = useState(false);
  const started = useRef(false);

  const toggle = () => {
    setOpen((o) => !o);
    if (started.current) return;
    started.current = true;
    window.googleTranslateElementInit = () => {
      const g = window.google?.translate;
      if (!g) return;
      new g.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,sw,fr", // English (default), Swahili, French only
          layout: g.TranslateElement.InlineLayout.HORIZONTAL,
          autoDisplay: false,
        },
        "google_translate_element"
      );
    };
    const s = document.createElement("script");
    s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    s.async = true;
    document.body.appendChild(s);
  };

  return (
    <div className="translate">
      <button type="button" className="translate__btn" onClick={toggle} aria-expanded={open} aria-label="Translate this page">
        <Languages size={16} /> <span>Translate</span>
      </button>
      <div id="google_translate_element" className="translate__panel" hidden={!open} />
    </div>
  );
}
