import React, { Suspense, useEffect, useRef, useState } from "react";

const LOAD_ALL = "nikadi:load-all";

/** Mounts its children (a lazy section) only when it is about to scroll into view. */
export function Deferred({ children, minHeight = 600 }: { children: React.ReactNode; minHeight?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reveal = () => setShow(true);
    window.addEventListener(LOAD_ALL, reveal);
    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver === "undefined") {
      reveal();
    } else if (ref.current) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            reveal();
            io?.disconnect();
          }
        },
        { rootMargin: "300px 0px" }
      );
      io.observe(ref.current);
    }
    return () => {
      window.removeEventListener(LOAD_ALL, reveal);
      io?.disconnect();
    };
  }, []);

  return (
    <div ref={ref} data-deferred={ready ? "ready" : "pending"} style={ready ? undefined : { minHeight }}>
      {show && (
        <Suspense fallback={null}>
          {children}
          <Ready onReady={() => setReady(true)} />
        </Suspense>
      )}
    </div>
  );
}

// Inside <Suspense>, this only mounts once the lazy section above it has loaded.
function Ready({ onReady }: { onReady: () => void }) {
  useEffect(onReady, [onReady]);
  return null;
}

/**
 * Scroll to an in-page anchor. Sections load on demand, so first make sure
 * everything is mounted, wait for the page height to settle, then scroll.
 */
export function scrollToHash(hash: string, smooth = true) {
  const pending = () => document.querySelector('[data-deferred="pending"]');
  if (pending()) window.dispatchEvent(new Event(LOAD_ALL));
  let last = -1;
  let stable = 0;
  let tries = 0;
  const tick = () => {
    const el = document.querySelector(hash);
    const h = document.documentElement.scrollHeight;
    stable = h === last ? stable + 1 : 0;
    last = h;
    const settled = !pending() && stable >= 2;
    if ((el && settled) || ++tries > 60) {
      el?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
      window.history.replaceState(null, "", hash);
      return;
    }
    window.setTimeout(tick, 100);
  };
  tick();
}
