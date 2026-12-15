import { useSwahili } from "../useLang";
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

const categoryPills = [
  { icon: Heart, label: "Weddings" },
  { icon: Plane, label: "Send-Offs" },
  { icon: Gift, label: "Birthdays" },
  { icon: Briefcase, label: "Corporate" },
  { icon: GraduationCap, label: "Graduations" },
  { icon: Baby, label: "Baby Showers" },
];

// Hero-size (440px) WebP versions of the wedding invitations, made by `npm run images`.
const heroCards = Object.entries(
  import.meta.glob("../assets/ecards/wedding/hero/*.webp", { eager: true, query: "?url", import: "default" })
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, url]) => ({
    url: url as string,
    name: (path.split("/").pop() ?? "").replace(/\.webp$/, "").replace(/^\d+-/, "").replace(/-/g, " "),
  }));
// Three well-spread designs (falls back to the first three if files are renamed).
const pick = ["royal-garden", "eucalyptus", "calla-lily"]
  .map((k) => heroCards.find((c) => c.name.replace(/ /g, "-").includes(k)))
  .filter((c): c is { url: string; name: string } => Boolean(c));
const showCards = pick.length === 3 ? pick : heroCards.slice(0, 3);

function Hero() {
  // Which card is the big one. Hover / focus / tap moves it; otherwise it rotates by itself.
  const [active, setActive] = useState(1);
  const [paused, setPaused] = useState(false);
  // Key phrases are worded by hand in Swahili (translate="no" keeps Google Translate away from them).
  const sw = useSwahili();
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % showCards.length), 4500);
    return () => window.clearInterval(t);
  }, [paused]);

  return (
    <>
      <section id="home" className="hero">
        <div className="hero__content">
          <div className="hero__copy">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="hero__eyebrow"
            >
              Welcome to Nikadi · Tanzania
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="hero__title"
              translate="no"
            >
              {sw ? "Mwaliko wako," : "Your invitation,"}
              <br />
              <span className="gradient-text">{sw ? "mikononi Mwako." : "in good hands."}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hero__subtitle"
            >
              We are Nikadi. We design stunning digital e-cards and deliver them to your guests via WhatsApp &amp; SMS.
              We confirm receipt, send reminders, and manage QR check-in on your event day.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="hero__cta"
            >
              <a href="#contact" className="btn-primary">
                <span translate="no">{sw ? "Anza Sasa" : "Let's Get Started"}</span> <ArrowRight size={16} />
              </a>
              <a href="#how-it-works" className="hero__play" aria-label="See how it works">
                <Play size={18} fill="currentColor" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="hero__proof"
            >
              <div className="hero__rating">
                <div className="hero__rating-stars">
                  {Array(5).fill(0).map((_, j) => (
                    <Star key={j} size={13} fill="#ffd700" color="#ffd700" />
                  ))}
                  <span>(4.9/5)</span>
                </div>
                <div className="hero__rating-row">
                  <strong>4.9</strong>
                  <span>Positive reviews from our clients</span>
                </div>
              </div>
              <div className="hero__divider" />
              <div className="hero__pills">
                {categoryPills.slice(0, 4).map((p) => (
                  <a key={p.label} href="#ecards" className="hero__pill">
                    <p.icon size={13} /> {p.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="hero__visual"
          >
            <div className="hero__cards" onMouseLeave={() => setPaused(false)}>
              {showCards.map((c, i) => (
                <a
                  key={c.url}
                  href="#ecards"
                  className={`hero__card ${i === active ? "is-active" : ""}`}
                  aria-label={`${c.name} invitation design`}
                  onMouseEnter={() => { setActive(i); setPaused(true); }}
                  onFocus={() => { setActive(i); setPaused(true); }}
                  onBlur={() => setPaused(false)}
                  onClick={(e) => {
                    // On touch screens the first tap brings the card forward; a second tap opens eCards.
                    if (i !== active) { e.preventDefault(); setActive(i); }
                  }}
                >
                  <span className="hero__card-frame">
                    <img
                      src={c.url}
                      alt={`${c.name} wedding invitation sample`}
                      width={440}
                      height={650}
                      decoding="async"
                      fetchPriority={i === 1 ? "high" : "auto"}
                    />
                  </span>
                </a>
              ))}
            </div>
            <a href="#ecards" className="hero__cards-link">
              <Sparkles size={14} /> {heroCards.length} wedding designs · Browse eCards <ArrowRight size={14} />
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default Hero;
