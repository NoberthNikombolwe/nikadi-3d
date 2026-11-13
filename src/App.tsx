import React, { useRef, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sphere, MeshDistortMaterial, Stars } from "@react-three/drei";
import * as THREE from "three";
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
} from "lucide-react";
import logoSvg from "./logo.svg";
import "./App.css";

// ─── 3D Background Components ────────────────────────────────────────────────

function FloatingOrb({ position, color, size = 1, speed = 1 }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.2 * speed;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.3 * speed;
  });
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh ref={meshRef} position={position}>
        <Sphere args={[size, 64, 64]}>
          <MeshDistortMaterial
            color={color}
            attach="material"
            distort={0.4}
            speed={2}
            roughness={0}
            metalness={0.8}
            transparent
            opacity={0.6}
          />
        </Sphere>
      </mesh>
    </Float>
  );
}

function RotatingRing({ position, color }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
    meshRef.current.rotation.z = state.clock.elapsedTime * 0.1;
  });
  return (
    <mesh ref={meshRef} position={position}>
      <torusGeometry args={[1.5, 0.05, 16, 100]} />
      <meshStandardMaterial color={color} metalness={1} roughness={0} transparent opacity={0.5} />
    </mesh>
  );
}

function HeroScene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#4169e1" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00d4ff" />
      <pointLight position={[0, 10, -10]} intensity={0.5} color="#ffffff" />
      <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
      <FloatingOrb position={[-4, 1, -2]} color="#1e3a8a" size={1.8} speed={0.8} />
      <FloatingOrb position={[4, -1, -3]} color="#0d47a1" size={1.2} speed={1.2} />
      <FloatingOrb position={[0, 3, -4]} color="#00bcd4" size={0.9} speed={0.6} />
      <FloatingOrb position={[-2, -2, -2]} color="#1565c0" size={0.7} speed={1.5} />
      <RotatingRing position={[3, 2, -3]} color="#00d4ff" />
      <RotatingRing position={[-3, -1, -4]} color="#4169e1" />
    </>
  );
}

// ─── GlassCard ───────────────────────────────────────────────────────────────

function GlassCard({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: -10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.02 }}
      className={`glass-card ${className}`}
    >
      {children}
    </motion.div>
  );
}

// ─── Navbar ──────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Home", href: "#home" },
    { label: "eCards", href: "#ecards" },
    { label: "Packages", href: "#packages" },
    { label: "How It Works", href: "#how-it-works" },
  ];

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner">
        <a href="#home" className="navbar__logo">
          <img src={logoSvg} alt="Nikadi" className="logo-icon" />
          <span>NIKADI</span>
        </a>
        <div className="navbar__links">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="navbar__link">
              {l.label}
            </a>
          ))}
          <a href="https://wa.me/255750301111" target="_blank" rel="noopener noreferrer" className="navbar__login">
            Login
          </a>
          <a href="#contact" className="btn-primary btn-sm">
            Get Started
          </a>
        </div>
        <button className="navbar__burger" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="navbar__mobile"
          >
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="navbar__mobile-link"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className="navbar__mobile-link navbar__mobile-cta"
              onClick={() => setOpen(false)}
            >
              Get Started
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

const categoryPills = [
  { icon: Heart, label: "Weddings" },
  { icon: Plane, label: "Send-Offs" },
  { icon: Gift, label: "Birthdays" },
  { icon: Briefcase, label: "Corporate" },
  { icon: GraduationCap, label: "Graduations" },
  { icon: Baby, label: "Baby Showers" },
];

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__canvas">
        <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </Canvas>
      </div>
      <div className="hero__content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero__eyebrow"
        >
          DIGITAL E-CARDS · GUEST EXPERIENCE · TANZANIA
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="hero__pills"
        >
          {categoryPills.map((p, i) => (
            <motion.a
              key={p.label}
              href="#ecards"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.07 }}
              whileHover={{ scale: 1.08, y: -2 }}
              className="hero__pill"
            >
              <p.icon size={14} /> {p.label}
            </motion.a>
          ))}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="hero__title"
        >
          Your invitation,
          <br />
          <span className="gradient-text">in good hands.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45 }}
          className="hero__subtitle"
        >
          Nikadi designs stunning digital e-cards and delivers them via WhatsApp &amp; SMS.
          We confirm receipt, send reminders, and manage QR check-in on your event day.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="hero__cta"
        >
          <a href="#contact" className="btn-primary">
            <Zap size={16} /> Get Started
          </a>
          <a href="#packages" className="btn-glass">
            Compare Packages
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="hero__stats"
        >
          {[
            ["500+", "Happy Clients"],
            ["10K+", "E-Cards Sent"],
            ["200+", "Events Managed"],
            ["99%", "Success Rate"],
          ].map(([num, label]) => (
            <div key={label} className="hero__stat">
              <span className="hero__stat-num">{num}</span>
              <span className="hero__stat-label">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="hero__scroll"
      >
        <ChevronDown size={24} />
      </motion.div>
    </section>
  );
}

// ─── Packages Teaser ─────────────────────────────────────────────────────────

const pkgTiers = [
  { name: "Basic", price: "800", key: "eCard design & delivery to event host" },
  { name: "Standard", price: "1,000", key: "WhatsApp & SMS to all guests, QR scanning", popular: true },
  { name: "Premium", price: "1,200", key: "+ confirmation calls, attendance tracking" },
  { name: "Exclusive", price: "1,500", key: "+ thank-you SMS & bulk messaging" },
];

function PackagesTeaser() {
  return (
    <section className="pkg-teaser">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="pkg-teaser__header"
        >
          <span className="eyebrow-label">NIKADI · PACKAGES</span>
          <h2 className="pkg-teaser__headline">Choose your level of service</h2>
          <div className="pkg-teaser__note">
            <MessageCircle size={14} />
            WHATSAPP + SMS STARTS FROM STANDARD
          </div>
        </motion.div>

        <div className="pkg-teaser__grid">
          {pkgTiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`pkg-teaser__card glass-card ${t.popular ? "pkg-teaser__card--popular" : ""}`}
            >
              {t.popular && <div className="pkg-popular-badge">MOST POPULAR</div>}
              <div className="pkg-teaser__name">{t.name}</div>
              <div className="pkg-teaser__price">
                <span className="pkg-teaser__currency">Tsh</span>
                <span className="pkg-teaser__amount">{t.price}</span>
                <span className="pkg-teaser__unit">/ card</span>
              </div>
              <div className="pkg-teaser__key">{t.key}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="pkg-teaser__cta"
        >
          <a href="#packages" className="btn-glass">
            Explore packages &amp; pricing <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// ─── eCard Showcase ───────────────────────────────────────────────────────────

const eCards = [
  {
    id: "wedding",
    category: "WEDDING",
    name: "Royal Garden",
    icon: Heart,
    bg: "linear-gradient(135deg, #1a0a2e 0%, #2d1b4e 40%, #4a2070 100%)",
    accent: "#d4af37",
    sample: "Maria & Joseph",
    date: "Saturday, 14 June 2026",
  },
  {
    id: "sendoff",
    category: "SEND-OFF",
    name: "Golden Toast",
    icon: Plane,
    bg: "linear-gradient(135deg, #0a1628 0%, #1a3050 50%, #0d4f8c 100%)",
    accent: "#f0c040",
    sample: "Farewell, Amina!",
    date: "Friday, 20 June 2026",
  },
  {
    id: "birthday",
    category: "BIRTHDAY",
    name: "Midnight Bloom",
    icon: Gift,
    bg: "linear-gradient(135deg, #1a0535 0%, #3d0a6e 50%, #6b1fa8 100%)",
    accent: "#ff79c6",
    sample: "Thirty & Thriving",
    date: "Sunday, 5 July 2026",
  },
  {
    id: "corporate",
    category: "CORPORATE",
    name: "Studio Classic",
    icon: Briefcase,
    bg: "linear-gradient(135deg, #020917 0%, #0a1a40 50%, #1e3a8a 100%)",
    accent: "#00bcd4",
    sample: "Annual Gala 2026",
    date: "Thursday, 10 July 2026",
  },
  {
    id: "graduation",
    category: "GRADUATION",
    name: "New Chapter",
    icon: GraduationCap,
    bg: "linear-gradient(135deg, #0a2010 0%, #1a4030 50%, #2d6b50 100%)",
    accent: "#ffd700",
    sample: "David Kamau",
    date: "Saturday, 19 July 2026",
  },
];

function ECardMockup({ card, active }: { card: typeof eCards[0]; active: boolean }) {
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
          <div className="card-showcase__stack">
            {eCards.map((card, i) => (
              <motion.div
                key={card.id}
                className="card-showcase__slot"
                style={{
                  zIndex: active === i ? 10 : eCards.length - Math.abs(active - i),
                  transform: active === i
                    ? "translateX(0) rotate(0deg) scale(1)"
                    : `translateX(${(i - active) * 18}px) rotate(${(i - active) * 2}deg) scale(${1 - Math.abs(i - active) * 0.04})`,
                  opacity: Math.abs(i - active) > 2 ? 0 : 1,
                  transition: "all 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                onClick={() => setActive(i)}
              >
                <ECardMockup card={card} active={active === i} />
              </motion.div>
            ))}
          </div>

          <div className="card-showcase__selector">
            <p className="card-showcase__hint">Cards take turns at the front. Select any card to bring it forward.</p>
            <div className="card-showcase__list">
              {eCards.map((card, i) => (
                <motion.button
                  key={card.id}
                  whileHover={{ x: 6 }}
                  onClick={() => setActive(i)}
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

// ─── Two Paths Section ────────────────────────────────────────────────────────

function TwoPathsSection() {
  const paths = [
    {
      icon: MessageCircle,
      eyebrow: "INVITATION DELIVERY",
      title: "We send your invitations.",
      desc: "We design your custom eCard and distribute it to every guest via WhatsApp and SMS. We call each recipient to confirm delivery and send reminders before the big day.",
      href: "#packages",
      cta: "Explore delivery packages →",
      accent: "#25d366",
      delay: 0,
    },
    {
      icon: QrCode,
      eyebrow: "EVENT DAY MANAGEMENT",
      title: "We manage your arrivals.",
      desc: "On event day, our team is on the ground with QR scanning devices. Every guest is checked in seamlessly with their unique digital QR pass — no paper, no queues.",
      href: "#how-it-works",
      cta: "Explore event management →",
      accent: "#4169e1",
      delay: 0.12,
    },
  ];

  return (
    <section className="section two-paths">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section__header"
        >
          <span className="eyebrow-label">NIKADI · HOW WE WORK</span>
          <h2 className="section__title">One invitation team,<br />two ways we deliver</h2>
        </motion.div>
        <div className="two-paths__grid">
          {paths.map((p, i) => (
            <motion.a
              key={p.eyebrow}
              href={p.href}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: p.delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="two-paths__card glass-card"
            >
              <div className="two-paths__icon-wrap" style={{ "--path-accent": p.accent } as React.CSSProperties}>
                <p.icon size={28} />
              </div>
              <div className="two-paths__eyebrow">{p.eyebrow}</div>
              <h3 className="two-paths__title">{p.title}</h3>
              <p className="two-paths__desc">{p.desc}</p>
              <div className="two-paths__link">{p.cta}</div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Features Grid ─────────────────────────────────────────────────────────────

const features = [
  { icon: Sparkles, title: "Premium eCard Design", desc: "Beautiful, custom digital invitation cards designed for your specific event and style.", color: "#ffd700" },
  { icon: MessageCircle, title: "WhatsApp & SMS", desc: "Send invitations directly to every guest's phone via WhatsApp and SMS simultaneously.", color: "#25d366" },
  { icon: Phone, title: "Confirmation Calls", desc: "We personally call recipients to confirm they received and opened their invitation.", color: "#4169e1" },
  { icon: Bell, title: "Event Reminders", desc: "Automatic reminder messages sent to all guests the day before your event.", color: "#00bcd4" },
  { icon: QrCode, title: "Smart QR Check-In", desc: "On event day, our team scans each guest's unique QR code for seamless entry.", color: "#e91e63" },
  { icon: BarChart2, title: "Guest Insights", desc: "Real-time delivery confirmation and attendance tracking so you're never in the dark.", color: "#ff9800" },
];

function FeaturesGrid() {
  return (
    <section className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section__header"
        >
          <span className="eyebrow-label">NIKADI · FEATURES</span>
          <h2 className="section__title">A smoother way to bring<br />everyone together</h2>
          <p className="section__sub">Everything your event needs, handled professionally from first invite to final arrival.</p>
        </motion.div>
        <div className="features-grid">
          {features.map((f, i) => (
            <GlassCard key={f.title} delay={i * 0.08} className="feature-card">
              <div className="feature-icon" style={{ "--icon-color": f.color } as React.CSSProperties}>
                <f.icon size={26} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Full Pricing ─────────────────────────────────────────────────────────────

const packages = [
  {
    name: "BASIC",
    price: "800",
    popular: false,
    features: [
      "Custom eCard design",
      "Card delivered to event host",
    ],
  },
  {
    name: "STANDARD",
    price: "1,000",
    popular: true,
    features: [
      "Everything in Basic",
      "WhatsApp & SMS to all guests",
      "QR code scanning on event day",
    ],
  },
  {
    name: "PREMIUM",
    price: "1,200",
    popular: false,
    features: [
      "Everything in Standard",
      "Confirmation calls to guests",
      "Attendance confirmation tracking",
    ],
  },
  {
    name: "EXCLUSIVE",
    price: "1,500",
    popular: false,
    features: [
      "Everything in Premium",
      "Thank-you SMS to all guests",
      "Bulk SMS services included",
    ],
  },
];

function FullPricing({ onSelectPackage }: { onSelectPackage: (pkg: string) => void }) {
  return (
    <section id="packages" className="section section--dark">
      <div className="pkg-scene">
        <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.2} />
            <pointLight position={[5, 5, 5]} color="#4169e1" intensity={0.8} />
            <FloatingOrb position={[-6, 3, -5]} color="#0d47a1" size={2} speed={0.5} />
            <FloatingOrb position={[6, -2, -6]} color="#00bcd4" size={1.5} speed={0.7} />
            <Stars radius={80} depth={40} count={1500} factor={3} saturation={0} fade speed={0.5} />
          </Suspense>
        </Canvas>
      </div>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section__header"
        >
          <span className="eyebrow-label">NIKADI · PRICING</span>
          <h2 className="section__title">Packages for every event</h2>
          <p className="section__sub">Transparent pricing per card. No hidden fees.</p>
        </motion.div>
        <div className="packages-grid">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 50, rotateY: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              whileHover={{ y: -12, scale: 1.03 }}
              className={`pkg-card glass-card ${pkg.popular ? "pkg-card--popular" : ""}`}
            >
              {pkg.popular && <div className="pkg-badge">MOST POPULAR</div>}
              <div className="pkg-name">{pkg.name}</div>
              <div className="pkg-price">
                <span className="pkg-currency">Tsh</span>
                <span className="pkg-amount">{pkg.price}</span>
                <span className="pkg-unit">/ Card</span>
              </div>
              <ul className="pkg-features">
                {pkg.features.map((f) => (
                  <li key={f}>
                    <CheckCircle size={16} className="check-icon" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => onSelectPackage(pkg.name)}
                className={pkg.popular ? "btn-primary pkg-btn" : "btn-glass pkg-btn"}
              >
                {`Explore Nikadi ${pkg.name.charAt(0) + pkg.name.slice(1).toLowerCase()}`}
              </button>
            </motion.div>
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="pkg-volume"
        >
          Planning for more than 500 guests?{" "}
          <a href="https://wa.me/255750301111?text=Hi%20Nikadi%2C%20I%20need%20volume%20pricing%20for%20my%20event" target="_blank" rel="noopener noreferrer">
            Ask us about volume pricing
          </a>
        </motion.p>
      </div>
    </section>
  );
}

// ─── WhatsApp Demo ────────────────────────────────────────────────────────────

function WhatsAppDemo() {
  return (
    <section className="section whatsapp-demo">
      <div className="container">
        <div className="whatsapp-demo__layout">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="whatsapp-demo__copy"
          >
            <span className="eyebrow-label">NIKADI · DELIVERY</span>
            <h2 className="section__title" style={{ textAlign: "left", fontSize: "clamp(1.8rem,3.5vw,2.8rem)" }}>
              WhatsApp + SMS<br />to every guest
            </h2>
            <p style={{ color: "var(--tx3)", lineHeight: 1.7, margin: "1.5rem 0 2rem" }}>
              Every package includes WhatsApp and SMS delivery. Guests receive your beautiful eCard directly on their phone — no app download, no login required.
            </p>
            <div className="whatsapp-demo__stats">
              {[
                { n: "248", label: "Invites Sent" },
                { n: "186", label: "Attending", highlight: true },
                { n: "49", label: "Awaiting Reply" },
                { n: "13", label: "Can't Attend" },
              ].map((s) => (
                <div key={s.label} className={`demo-stat ${s.highlight ? "demo-stat--hi" : ""}`}>
                  <div className="demo-stat__n">{s.n}</div>
                  <div className="demo-stat__l">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="demo-updated">
              <div className="demo-dot" />
              UPDATED JUST NOW
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="whatsapp-demo__phone"
          >
            <div className="phone-frame">
              <div className="phone-notch" />
              <div className="phone-screen">
                <div className="phone-header">
                  <div className="phone-avatar"><MessageCircle size={16} /></div>
                  <div>
                    <div className="phone-contact">Nikadi Events</div>
                    <div className="phone-status">online</div>
                  </div>
                </div>
                <div className="phone-chat">
                  <div className="chat-bubble chat-bubble--in">
                    <div className="chat-time">10:14 AM</div>
                    <p>Habari Malaika 🌸</p>
                    <p>You are cordially invited to</p>
                    <p><strong>Maria &amp; Joseph's Wedding</strong></p>
                    <p>Saturday, 14 June 2026</p>
                    <div className="chat-link">📎 Open Invitation Card →</div>
                    <p style={{ marginTop: "0.5rem", fontSize: "0.78rem" }}>Reply <strong>YES</strong> to confirm attendance</p>
                  </div>
                  <div className="chat-bubble chat-bubble--out">
                    <div className="chat-time">10:16 AM</div>
                    <p>YES ✅</p>
                  </div>
                  <div className="chat-rsvp">
                    <CheckCircle size={14} style={{ color: "#25d366" }} />
                    RSVP CONFIRMED
                  </div>
                  <div className="chat-bubble chat-bubble--in">
                    <div className="chat-time">10:16 AM</div>
                    <p>Wonderful! Your QR guest pass has been sent. See you on the 14th!</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Event Journey ────────────────────────────────────────────────────────────

function EventJourney() {
  const steps = [
    {
      n: "01",
      eyebrow: "YOUR INVITATION",
      title: "We design your eCard",
      desc: "Tell us about your event and we'll create a stunning custom digital invitation. FREE premium designs included with every package.",
      icon: Sparkles,
    },
    {
      n: "02",
      eyebrow: "REACH YOUR GUESTS",
      title: "WhatsApp + SMS delivery",
      desc: "We send your invitation to every guest and follow up with confirmation calls so you know exactly who received it.",
      icon: MessageCircle,
    },
    {
      n: "03",
      eyebrow: "SMOOTH ARRIVALS",
      title: "QR check-in on the day",
      desc: "Our team arrives with scanning devices. Every guest checks in with their unique QR code — no queues, no confusion.",
      icon: QrCode,
    },
  ];

  return (
    <section id="how-it-works" className="section section--dark">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section__header"
        >
          <span className="eyebrow-label">NIKADI · PROCESS</span>
          <h2 className="section__title">A clear plan,<br />from invite to arrival</h2>
        </motion.div>
        <div className="journey-grid">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              className="journey-card glass-card"
            >
              <div className="journey-num">{s.n}</div>
              <div className="journey-eyebrow">{s.eyebrow}</div>
              <div className="journey-icon"><s.icon size={22} /></div>
              <h3 className="journey-title">{s.title}</h3>
              <p className="journey-desc">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="events-strip"
        >
          <h3 className="section__title" style={{ fontSize: "1.6rem", marginBottom: "1.5rem" }}>
            Perfect for every occasion
          </h3>
          <div className="events-row">
            {[
              { icon: Heart, label: "Weddings" },
              { icon: Plane, label: "Send-Offs" },
              { icon: Gift, label: "Birthdays" },
              { icon: GraduationCap, label: "Graduations" },
              { icon: Briefcase, label: "Corporate" },
              { icon: Baby, label: "Baby Showers" },
              { icon: Sparkles, label: "Any Event" },
            ].map((e, i) => (
              <motion.div
                key={e.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ scale: 1.08, y: -4 }}
                className="event-chip glass-card"
              >
                <e.icon size={15} /> {e.label}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

const testimonials = [
  {
    name: "Grace Mwadini",
    role: "Wedding Client",
    text: "Nikadi made our wedding invitations absolutely stunning! Our guests were amazed by the digital cards and the WhatsApp delivery was so convenient.",
  },
  {
    name: "Ahmed Hassan",
    role: "Corporate Event Planner",
    text: "Professional service from start to finish! The QR code scanning on event day made check-ins seamless. We saved a lot on printing costs too.",
  },
  {
    name: "Amina Juma",
    role: "Birthday Party Host",
    text: "The customization options are amazing! Everyone was asking where I got my invitations from. The confirmation calls gave me real peace of mind.",
  },
  {
    name: "David Kamau",
    role: "Corporate Manager",
    text: "Efficient, reliable, and professional. They handled our product launch invitations perfectly. Real-time delivery confirmations were very helpful.",
  },
  {
    name: "Sarah Mtume",
    role: "Event Organizer",
    text: "Best decision for our gala! The beautiful designs and seamless delivery made our event feel premium. Guests are still complimenting the invitations!",
  },
  {
    name: "James Kipchoge",
    role: "Wedding Couple",
    text: "From design to delivery, everything was perfect! The confirmation calls ensured everyone got our invitation. Highly professional service!",
  },
];

function Testimonials() {
  return (
    <section className="section testimonials">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section__header"
        >
          <span className="eyebrow-label">NIKADI · REVIEWS</span>
          <h2 className="section__title">What our clients say</h2>
        </motion.div>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <GlassCard key={t.name} delay={i * 0.08}>
              <div className="stars">
                {Array(5).fill(0).map((_, j) => (
                  <Star key={j} size={14} fill="#ffd700" color="#ffd700" />
                ))}
              </div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">{t.name[0]}</div>
                <div>
                  <div className="author-name">{t.name}</div>
                  <div className="author-role">{t.role}</div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────

const faqs = [
  {
    q: "How long does it take to design the e-cards?",
    a: "Typically, we deliver custom-designed e-cards within 2–3 business days. For rush orders, we offer a 24-hour turnaround.",
  },
  {
    q: "Can I customize the design of my invitation card?",
    a: "Absolutely! Our Premium and Exclusive packages include full customization. You can choose colors, fonts, images, and layouts.",
  },
  {
    q: "What if guests don't confirm receipt?",
    a: "With our Standard and higher packages, we make confirmation calls to guests who don't respond to the e-card message.",
  },
  {
    q: "How does the QR code scanning work?",
    a: "Each e-card contains a unique QR code. On event day, we bring scanning devices to verify each guest's arrival instantly.",
  },
  {
    q: "Are the e-cards secure and spam-free?",
    a: "Yes! We use direct WhatsApp and SMS channels. No spam, no third-party involvement. Your guest data is kept confidential.",
  },
  {
    q: "Can I send reminder messages before the event?",
    a: "Yes! Premium and Exclusive packages include automatic reminder SMS messages sent to guests the day before your event.",
  },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "760px" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section__header"
        >
          <span className="eyebrow-label">NIKADI · FAQ</span>
          <h2 className="section__title">Frequently Asked Questions</h2>
        </motion.div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="faq-item glass-card"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <div className="faq-question">
                <span>{f.q}</span>
                <motion.div animate={{ rotate: open === i ? 45 : 0 }}>
                  <X size={18} className="faq-icon" />
                </motion.div>
              </div>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="faq-answer"
                  >
                    <p>{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────────────

const PKG_OPTIONS: Record<string, string> = {
  BASIC: "Basic – 800 Tsh",
  STANDARD: "Standard – 1,000 Tsh",
  PREMIUM: "Premium – 1,200 Tsh",
  EXCLUSIVE: "Exclusive – 1,500 Tsh",
};

function ContactSection({ selectedPkg }: { selectedPkg: string }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "", event: "", pkg: "", message: "" });
  const [sent, setSent] = useState(false);
  const pkgRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    if (selectedPkg && PKG_OPTIONS[selectedPkg]) {
      setForm((prev) => ({ ...prev, pkg: PKG_OPTIONS[selectedPkg] }));
      setTimeout(() => {
        if (pkgRef.current) {
          pkgRef.current.focus();
          pkgRef.current.style.boxShadow = "0 0 12px rgba(65,105,225,0.6)";
          setTimeout(() => { if (pkgRef.current) pkgRef.current.style.boxShadow = ""; }, 2000);
        }
      }, 600);
    }
  }, [selectedPkg]);

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      "*NEW BOOKING REQUEST — NIKADI*",
      "",
      "*Customer Details:*",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email || "N/A"}`,
      "",
      "*Event Details:*",
      `Event Type: ${form.event || "N/A"}`,
      `Package: ${form.pkg || "N/A"}`,
      "",
      "*Message:*",
      form.message || "N/A",
    ].join("\n");
    window.open("https://wa.me/255750301111?text=" + encodeURIComponent(msg), "_blank");
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: "", phone: "", email: "", event: "", pkg: "", message: "" });
    }, 4000);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section__header"
        >
          <span className="eyebrow-label">NIKADI · CONTACT</span>
          <h2 className="section__title">Tell us what you're celebrating</h2>
          <p className="section__sub">Start your invitation journey today. We'll get back to you within a few hours.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="contact-wa-cta"
        >
          <a
            href="https://wa.me/255750301111?text=Hi%20Nikadi%2C%20I%27d%20like%20to%20get%20started%20with%20my%20event%20invitations!"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            <MessageCircle size={20} />
            Chat on WhatsApp
          </a>
          <span className="contact-or">or fill the form below</span>
        </motion.div>

        <div className="contact-grid">
          <GlassCard delay={0}>
            <h3 className="contact-info-title">Contact Information</h3>
            <div className="contact-items">
              {[
                { icon: Mail, label: "Email", value: "info@nikadi.co.tz", href: "mailto:info@nikadi.co.tz" },
                { icon: Phone, label: "Phone 1", value: "+255 750 301 111", href: "tel:+255750301111" },
                { icon: Phone, label: "Phone 2", value: "+255 747 639 180", href: "tel:+255747639180" },
                { icon: Instagram, label: "Instagram", value: "@nikadi_tz", href: "https://www.instagram.com/nikadi_tz/" },
              ].map((item) => (
                <div key={item.label} className="contact-item">
                  <div className="contact-item-icon">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <div className="contact-item-label">{item.label}</div>
                    <a href={item.href} className="contact-item-value" target="_blank" rel="noopener noreferrer">
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard delay={0.15}>
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="form-success"
                >
                  <CheckCircle size={48} color="#4caf50" />
                  <h3>Message Sent!</h3>
                  <p>We'll get back to you soon.</p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name</label>
                      <input name="name" value={form.name} onChange={handle} placeholder="Your full name" required />
                    </div>
                    <div className="form-group">
                      <label>Phone Number</label>
                      <input name="phone" value={form.phone} onChange={handle} placeholder="+255 xxx xxx xxx" required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input name="email" type="email" value={form.email} onChange={handle} placeholder="your@email.com" />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Event Type</label>
                      <select name="event" value={form.event} onChange={handle}>
                        <option value="">Select event type</option>
                        <option>Wedding</option>
                        <option>Send-Off</option>
                        <option>Birthday</option>
                        <option>Graduation</option>
                        <option>Corporate Event</option>
                        <option>Baby Shower</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Package</label>
                      <select ref={pkgRef} name="pkg" value={form.pkg} onChange={handle}>
                        <option value="">Choose a package</option>
                        <option>Basic – 800 Tsh</option>
                        <option>Standard – 1,000 Tsh</option>
                        <option>Premium – 1,200 Tsh</option>
                        <option>Exclusive – 1,500 Tsh</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Message</label>
                    <textarea name="message" value={form.message} onChange={handle} placeholder="Tell us about your event…" rows={4} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                    <Send size={16} /> Send Message via WhatsApp
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="footer glass-card">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img src={logoSvg} alt="Nikadi" className="logo-icon" />
          <div>
            <div className="footer__name">NIKADI</div>
            <div className="footer__tagline">Where Modern Invitations Begin.</div>
          </div>
        </div>
        <div className="footer__links">
          <a href="/privacy-policy" className="footer__link">Privacy Policy</a>
          <a href="/terms" className="footer__link">Terms of Service</a>
        </div>
        <div className="footer__socials">
          <a href="https://www.instagram.com/nikadi_tz/" target="_blank" rel="noopener noreferrer" className="footer__social-link">
            <Instagram size={20} />
          </a>
          <a href="https://www.facebook.com/61583301514369/about/" target="_blank" rel="noopener noreferrer" className="footer__social-link">
            <Facebook size={20} />
          </a>
          <a href="https://wa.me/255750301111" target="_blank" rel="noopener noreferrer" className="footer__social-link footer__social-link--wa">
            <MessageCircle size={20} />
          </a>
        </div>
        <div className="footer__copy">
          <div>© 2026 Nikadi · Dar es Salaam, Tanzania</div>
          <div className="footer__address">Posta House, Floor 1</div>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [selectedPkg, setSelectedPkg] = useState("");

  const handleSelectPackage = (pkg: string) => {
    setSelectedPkg(pkg);
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <PackagesTeaser />
      <CardShowcase />
      <TwoPathsSection />
      <FeaturesGrid />
      <FullPricing onSelectPackage={handleSelectPackage} />
      <WhatsAppDemo />
      <EventJourney />
      <Testimonials />
      <FAQ />
      <ContactSection selectedPkg={selectedPkg} />
      <Footer />
    </div>
  );
}
