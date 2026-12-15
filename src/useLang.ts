import { useEffect, useState } from "react";

/** True while Swahili is selected. Lets hand-written Swahili replace Google's translation for key phrases. */
export function useSwahili(): boolean {
  const [sw, setSw] = useState(() => {
    try { return localStorage.getItem("nikadi-lang") === "sw"; } catch { return false; }
  });
  useEffect(() => {
    const on = (e: Event) => setSw((e as CustomEvent<string>).detail === "sw");
    window.addEventListener("nikadi:lang", on);
    return () => window.removeEventListener("nikadi:lang", on);
  }, []);
  return sw;
}
