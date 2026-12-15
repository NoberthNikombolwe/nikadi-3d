import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  Instagram,
  CheckCircle,
  Star,
  ChevronDown,
  Menu,
  X,
  QrCode,
  MessageCircle,
  Bell,
  Zap,
  Facebook,
  BarChart2,
  ArrowRight,
  Send,
  Sparkles,
  Heart,
  Plane,
  Gift,
  Briefcase,
  GraduationCap,
  Baby,
  Play,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import logoSvg from "../logo.svg";
import GlassCard from "../components/GlassCard";

// Compressed WebP versions made by `npm run images` from originals/wedding/ (sorted by file name).
const byName = (m: Record<string, unknown>) =>
  Object.entries(m).sort(([x], [y]) => x.localeCompare(y)).map(([, url]) => url as string);
const weddingImages: string[] = byName(
  import.meta.glob("../assets/ecards/wedding/*.webp", { eager: true, query: "?url", import: "default" })
);
const weddingThumbs: string[] = byName(
  import.meta.glob("../assets/ecards/wedding/thumbs/*.webp", { eager: true, query: "?url", import: "default" })
);

type ECard = {
  id: string; category: string; name: string; icon: React.ElementType;
  bg: string; accent: string; sample: string; date: string; images?: string[]; thumbs?: string[];
};

const eCards: ECard[] = [
  {
    id: "wedding",
    images: weddingImages,
    thumbs: weddingThumbs,
    category: "WEDDING",
    name: "Royal Garden",
    icon: Heart,
    bg: "#2d1b4e",
    accent: "#d4af37",
    sample: "Maria & Joseph",
    date: "Saturday, 14 June 2026",
  },
  {
    id: "sendoff",
    category: "SEND-OFF",
    name: "Golden Toast",
    icon: Plane,
    bg: "#1a3050",
    accent: "#f0c040",
    sample: "Farewell, Amina!",
    date: "Friday, 20 June 2026",
  },
  {
    id: "birthday",
    category: "BIRTHDAY",
    name: "Midnight Bloom",
    icon: Gift,
    bg: "#3d0a6e",
    accent: "#ff79c6",
    sample: "Thirty & Thriving",
    date: "Sunday, 5 July 2026",
  },
  {
    id: "corporate",
    category: "CORPORATE",
    name: "Studio Classic",
    icon: Briefcase,
    bg: "#0a1a40",
    accent: "#00bcd4",
    sample: "Annual Gala 2026",
    date: "Thursday, 10 July 2026",
  },
  {
    id: "graduation",
    category: "GRADUATION",
    name: "New Chapter",
    icon: GraduationCap,
    bg: "#1a4030",
    accent: "#ffd700",
    sample: "David Kamau",
    date: "Saturday, 19 July 2026",
  },
];

function ECardMockup({ card, active, image }: { card: ECard; active: boolean; image?: string }) {
  if (image) {
    return (
      <div className={`ecard-mockup ecard-mockup--image ${active ? "ecard-mockup--active" : ""}`}>
        <img src={image} alt={`${card.name} invitation sample`} width={600} height={900} decoding="async" loading="lazy" />
      </div>
    );
  }
  return (
    <div
      className={`ecard-mockup ${active ? "ecard-mockup--active" : ""}`}
      style={{ background: card.bg }}
    >
      <div className="ecard-mockup__inner">
        <div className="ecard-mockup__cat" style={{ color: card.accent, borderColor: card.accent }}>
          {card.category}
        </div>
        <div className="ecard-mockup__divider" style={{ background: card.accent }} />
        <div className="ecard-mockup__name">{card.sample}</div>
        <div className="ecard-mockup__label">cordially invites you</div>
        <div className="ecard-mockup__date">{card.date}</div>
        <div className="ecard-mockup__qr">
          <div className="ecard-mockup__qr-box">
            <QrCode size={28} style={{ color: card.accent }} />
          </div>
          <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.65rem", letterSpacing: "0.1em" }}>
            UNIQUE QR GUEST PASS
          </span>
        </div>
        <div className="ecard-mockup__badge" style={{ background: card.accent }}>
          Included with package
        </div>
      </div>
    </div>
  );
}

function CardShowcase() {
  const [active, setActive] = useState(0);
  const [variant, setVariant] = useState(0);
  const images = eCards[active].images ?? [];
  const select = (i: number) => { setActive(i); setVariant(0); };
  const step = (d: number) => setVariant((v) => (v + d + images.length) % images.length);

  return (
    <section id="ecards" className="section card-showcase">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section__header"
        >
          <span className="eyebrow-label">NIKADI · INVITATION DESIGNS</span>
          <h2 className="section__title">Choose a premium eCard</h2>
          <p className="section__sub">Select any card to preview it. Every design is included with your package.</p>
        </motion.div>

        <div className="card-showcase__layout">
          <div className="card-showcase__preview">
          <div className="card-showcase__stack">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${eCards[active].id}-${variant}`}
                className="card-showcase__slot"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
              >
                <ECardMockup card={eCards[active]} active image={images[variant]} />
              </motion.div>
            </AnimatePresence>
          </div>
          {images.length > 1 && (
            <div className="card-gallery">
              <div className="card-gallery__nav">
                <button onClick={() => step(-1)} aria-label="Previous design"><ChevronLeft size={18} /></button>
                <span>{variant + 1} / {images.length}</span>
                <button onClick={() => step(1)} aria-label="Next design"><ChevronRight size={18} /></button>
              </div>
              <div className="card-gallery__thumbs">
                {images.map((src, n) => (
                  <button
                    key={src}
                    onClick={() => setVariant(n)}
                    className={n === variant ? "is-active" : ""}
                    aria-label={`Design ${n + 1}`}
                  >
                    <img src={(eCards[active].thumbs ?? images)[n]} alt="" width={48} height={72} loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>
            </div>
          )}
          </div>

          <div className="card-showcase__selector">
            <p className="card-showcase__hint">Select a design to preview it.</p>
            <div className="card-showcase__list">
              {eCards.map((card, i) => (
                <motion.button
                  key={card.id}
                  whileHover={{ x: 6 }}
                  onClick={() => select(i)}
                  className={`card-showcase__item ${active === i ? "card-showcase__item--active" : ""}`}
                >
                  <div
                    className="card-showcase__swatch"
                    style={{ background: card.bg }}
                  >
                    <card.icon size={18} color="#fff" />
                  </div>
                  <div className="card-showcase__meta">
                    <div className="card-showcase__meta-name">{card.name}</div>
                    <div className="card-showcase__meta-cat">{card.category}</div>
                  </div>
                  {active === i && <ChevronDown size={14} style={{ transform: "rotate(-90deg)", color: "var(--cyan)", flexShrink: 0 }} />}
                </motion.button>
              ))}
            </div>
            <a href="#contact" className="btn-primary" style={{ marginTop: "1.5rem", justifyContent: "center" }}>
              <Send size={15} /> Order Your eCard
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CardShowcase;
