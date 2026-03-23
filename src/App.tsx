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
} from "lucide-react";
import logoSvg from "./logo.svg";
import "./App.css";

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
      <meshStandardMaterial
        color={color}
        metalness={1}
        roughness={0}
        transparent
        opacity={0.5}
      />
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
      <Stars
        radius={100}
        depth={50}
        count={3000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />
      <FloatingOrb
        position={[-4, 1, -2]}
        color="#1e3a8a"
        size={1.8}
        speed={0.8}
      />
      <FloatingOrb
        position={[4, -1, -3]}
        color="#0d47a1"
        size={1.2}
        speed={1.2}
      />
      <FloatingOrb
        position={[0, 3, -4]}
        color="#00bcd4"
        size={0.9}
        speed={0.6}
      />
      <FloatingOrb
        position={[-2, -2, -2]}
        color="#1565c0"
        size={0.7}
        speed={1.5}
      />
      <RotatingRing position={[3, 2, -3]} color="#00d4ff" />
      <RotatingRing position={[-3, -1, -4]} color="#4169e1" />
    </>
  );
}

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

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = ["Home", "Services", "Packages", "How It Works", "Contact"];
  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner">
        <a href="#home" className="navbar__logo">
          <img src={logoSvg} alt="Nikadi" className="logo-icon" />
          <span>NIKADI</span>
        </a>
        <div className="navbar__links">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(/\s+/g, "-")}`}
              className="navbar__link"
            >
              {l}
            </a>
          ))}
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
                key={l}
                href={`#${l.toLowerCase().replace(/\s+/g, "-")}`}
                className="navbar__mobile-link"
                onClick={() => setOpen(false)}
              >
                {l}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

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
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="hero__badge"
        >
          <Zap size={14} /> Tanzania's #1 Digital Invitation Platform
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="hero__title"
        >
          Digital <span className="gradient-text">E-Card</span>
          <br />
          Invitations
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="hero__subtitle"
        >
          Create stunning invitation e-cards and send them via WhatsApp & SMS.
          <br />
          We confirm receipt, send reminders, and manage your event with
          professional QR scanning.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45 }}
          className="hero__cta"
        >
          <a href="#packages" className="btn-primary">
            View Packages
          </a>
          <a href="#contact" className="btn-glass">
            Get Started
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

const services = [
  {
    icon: MessageCircle,
    title: "WhatsApp & SMS",
    desc: "Send beautiful e-cards directly via WhatsApp and SMS to your guests instantly.",
    color: "#25d366",
  },
  {
    icon: Phone,
    title: "Confirmation Calls",
    desc: "We call recipients to personally confirm they received your invitation card.",
    color: "#4169e1",
  },
  {
    icon: Bell,
    title: "Event Reminders",
    desc: "Automatic reminders sent to invitees before your special event day.",
    color: "#00bcd4",
  },
  {
    icon: QrCode,
    title: "QR Scanning",
    desc: "Professional card scanning on your event day for smooth, seamless entry.",
    color: "#e91e63",
  },
];

function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section__header"
        >
          <span className="section__badge">What We Offer</span>
          <h2 className="section__title">Our Services</h2>
          <p className="section__sub">
            Everything you need for a perfect digital invitation experience
          </p>
        </motion.div>
        <div className="services-grid">
          {services.map((s, i) => (
            <GlassCard key={s.title} delay={i * 0.1}>
              <div
                className="service-icon"
                style={{ "--icon-color": s.color } as React.CSSProperties}
              >
                <s.icon size={28} />
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

const packages = [
  {
    name: "BASIC",
    price: "800",
    popular: false,
    features: [
      "Design of modern invitation cards",
      "Sending cards to the event host",
    ],
  },
  {
    name: "STANDARD",
    price: "1,000",
    popular: true,
    features: [
      "All Basic Package services",
      "Distribution via SMS & WhatsApp",
      "Card scanning on event day",
    ],
  },
  {
    name: "PREMIUM",
    price: "1,200",
    popular: false,
    features: [
      "All Standard Package services",
      "Phone call follow-ups",
      "Confirm guest attendance",
    ],
  },
  {
    name: "EXCLUSIVE",
    price: "1,500",
    popular: false,
    features: [
      "All Premium Package services",
      "Thank-you SMS to all guests",
      "Bulk SMS services",
    ],
  },
];

function Packages({
  onSelectPackage,
}: {
  onSelectPackage: (pkg: string) => void;
}) {
  return (
    <section id="packages" className="section section--dark">
      <div className="pkg-scene">
        <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.2} />
            <pointLight position={[5, 5, 5]} color="#4169e1" intensity={0.8} />
            <FloatingOrb
              position={[-6, 3, -5]}
              color="#0d47a1"
              size={2}
              speed={0.5}
            />
            <FloatingOrb
              position={[6, -2, -6]}
              color="#00bcd4"
              size={1.5}
              speed={0.7}
            />
            <Stars
              radius={80}
              depth={40}
              count={1500}
              factor={3}
              saturation={0}
              fade
              speed={0.5}
            />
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
          <span className="section__badge">Pricing</span>
          <h2 className="section__title">Our Packages</h2>
          <p className="section__sub">Choose the perfect plan for your event</p>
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
              {pkg.popular && <div className="pkg-badge">POPULAR</div>}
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
                className={
                  pkg.popular ? "btn-primary pkg-btn" : "btn-glass pkg-btn"
                }
              >
                Select Plan
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  {
    n: "01",
    title: "Choose Your Package",
    desc: "Select the package that best fits your event needs and budget.",
  },
  {
    n: "02",
    title: "Design Your E-Card",
    desc: "Work with our team to create a beautiful, custom invitation card.",
  },
  {
    n: "03",
    title: "We Send & Confirm",
    desc: "We deliver via WhatsApp/SMS and call to confirm receipt.",
  },
  {
    n: "04",
    title: "Enjoy Your Event",
    desc: "We send reminders and provide QR scanning on your event day.",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section__header"
        >
          <span className="section__badge">Process</span>
          <h2 className="section__title">How It Works</h2>
          <p className="section__sub">
            Four simple steps to your perfect event
          </p>
        </motion.div>
        <div className="steps-grid">
          {steps.map((s, i) => (
            <GlassCard key={s.n} delay={i * 0.15}>
              <div className="step-number">{s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </GlassCard>
          ))}
        </div>
        <div className="events-strip">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="section__title"
            style={{ fontSize: "1.8rem", marginBottom: "2rem" }}
          >
            Perfect For All Events
          </motion.h3>
          <div className="events-row">
            {[
              "💍 Weddings",
              "🎉 Sendoff",
              "🎂 Birthdays",
              "🎓 Graduations",
              "💼 Corporate",
              "👶 Baby Shower",
              "✨ Any Event",
            ].map((e, i) => (
              <motion.div
                key={e}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ scale: 1.08, y: -4 }}
                className="event-chip glass-card"
              >
                {e}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    name: "Grace Mwadini",
    role: "Wedding Client",
    text: "Nikadi made our wedding invitations absolutely stunning! Our guests were amazed by the digital cards and the WhatsApp delivery was so convenient.",
  },
  {
    name: "Ahmed Hassan",
    role: "Corporate Event Planner",
    text: "Professional service from start to finish! The QR code scanning on event day made check-ins seamless. We saved a lot on printing costs too!",
  },
  {
    name: "Amina Juma",
    role: "Birthday Party Host",
    text: "The customization options are amazing! I was able to personalize every detail of my daughter's birthday invitation. Everyone loved the look!",
  },
  {
    name: "David Kamau",
    role: "Corporate Manager",
    text: "Efficient, reliable, and professional team! They handled our product launch invitations perfectly. The analytics showing delivery confirmations was very helpful.",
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
    <section className="section section--dark testimonials">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section__header"
        >
          <span className="section__badge">Reviews</span>
          <h2 className="section__title">What Our Clients Say</h2>
        </motion.div>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <GlassCard key={t.name} delay={i * 0.1}>
              <div className="stars">
                {Array(5)
                  .fill(0)
                  .map((_, j) => (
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

const faqs = [
  {
    q: "How long does it take to design the e-cards?",
    a: "Typically, we deliver custom-designed e-cards within 2-3 business days. For rush orders, we offer 24-hour turnaround.",
  },
  {
    q: "Can I customize the design of my invitation card?",
    a: "Absolutely! Our Premium and Exclusive packages include full customization options. You can choose colors, fonts, images, and layouts.",
  },
  {
    q: "What if guests don't confirm receipt?",
    a: "With our Standard and higher packages, we make confirmation calls to guests who don't respond to the e-card message.",
  },
  {
    q: "How does the QR code scanning work?",
    a: "Each e-card contains a unique QR code. On event day, we provide scanning devices to verify guest arrival instantly.",
  },
  {
    q: "Are the e-cards secure and spam-free?",
    a: "Yes! We use secure WhatsApp and SMS channels directly. No spam, no third-party involvement. Your guest data is kept confidential.",
  },
  {
    q: "Can I send reminder messages before the event?",
    a: "Yes! Premium and Exclusive packages include automatic reminder SMS messages sent to guests 1 day before your event.",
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
          <span className="section__badge">FAQ</span>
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

const PKG_OPTIONS: Record<string, string> = {
  BASIC: "Basic – 800 Tsh",
  STANDARD: "Standard – 1,000 Tsh",
  PREMIUM: "Premium – 1,200 Tsh",
  EXCLUSIVE: "Exclusive – 1,500 Tsh",
};

function Contact({ selectedPkg }: { selectedPkg: string }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    event: "",
    pkg: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const contactRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    if (selectedPkg && PKG_OPTIONS[selectedPkg]) {
      setForm((prev) => ({ ...prev, pkg: PKG_OPTIONS[selectedPkg] }));
      // Brief highlight on the package select
      setTimeout(() => {
        if (contactRef.current) {
          contactRef.current.focus();
          contactRef.current.style.boxShadow = "0 0 12px rgba(65,105,225,0.6)";
          setTimeout(() => {
            if (contactRef.current) contactRef.current.style.boxShadow = "";
          }, 2000);
        }
      }, 600);
    }
  }, [selectedPkg]);

  const handle = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      "📋 *NEW BOOKING REQUEST*",
      "",
      "*Customer Details:*",
      `👤 Name: ${form.name}`,
      `📱 Phone: ${form.phone}`,
      `📧 Email: ${form.email || "N/A"}`,
      "",
      "*Event Details:*",
      `🎉 Event Type: ${form.event || "N/A"}`,
      `📦 Package: ${form.pkg || "N/A"}`,
      "",
      "*Message:*",
      form.message || "N/A",
    ].join("\n");
    window.open(
      "https://wa.me/255750301111?text=" + encodeURIComponent(msg),
      "_blank",
    );
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({
        name: "",
        phone: "",
        email: "",
        event: "",
        pkg: "",
        message: "",
      });
    }, 4000);
  };
  return (
    <section id="contact" className="section section--dark">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section__header"
        >
          <span className="section__badge">Contact</span>
          <h2 className="section__title">Get In Touch</h2>
          <p className="section__sub">
            Ready to create your perfect event invitation?
          </p>
        </motion.div>
        <div className="contact-grid">
          <GlassCard delay={0}>
            <h3 className="contact-info-title">Contact Information</h3>
            <div className="contact-items">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "info@nikadi.co.tz",
                  href: "mailto:info@nikadi.co.tz",
                },
                {
                  icon: Phone,
                  label: "Phone",
                  value: "+255 750 301 111",
                  href: "tel:+255750301111",
                },
                {
                  icon: Instagram,
                  label: "Instagram",
                  value: "@nikadi_tz",
                  href: "https://www.instagram.com/nikadi_tz/",
                },
              ].map((item) => (
                <div key={item.label} className="contact-item">
                  <div className="contact-item-icon">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <div className="contact-item-label">{item.label}</div>
                    <a href={item.href} className="contact-item-value">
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
                <motion.form
                  key="form"
                  onSubmit={submit}
                  className="contact-form"
                >
                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name</label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handle}
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Phone Number</label>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handle}
                        placeholder="+255 xxx xxx xxx"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handle}
                      placeholder="your@email.com"
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Event Type</label>
                      <select name="event" value={form.event} onChange={handle}>
                        <option value="">Select event type</option>
                        <option>Wedding</option>
                        <option>Birthday</option>
                        <option>Graduation</option>
                        <option>Corporate Event</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Package</label>
                      <select
                        ref={contactRef}
                        name="pkg"
                        value={form.pkg}
                        onChange={handle}
                      >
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
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handle}
                      placeholder="Tell us about your event..."
                      rows={4}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ width: "100%" }}
                  >
                    Send Message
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

function Footer() {
  return (
    <footer className="footer glass-card">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img src={logoSvg} alt="Nikadi" className="logo-icon" />
          <div>
            <div className="footer__name">NIKADI</div>
            <div className="footer__tagline">
              Where Modern Invitations Begin.
            </div>
          </div>
        </div>
        <div className="footer__socials">
          <a
            href="https://www.instagram.com/nikadi_tz/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social-link"
          >
            <Instagram size={20} />
          </a>
          <a
            href="https://www.facebook.com/61583301514369/about/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social-link"
          >
            <Facebook size={20} />
          </a>
          <a
            href="https://wa.me/255750301111"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social-link"
          >
            <MessageCircle size={20} />
          </a>
        </div>
        <div className="footer__copy">© 2026 Nikadi. All rights reserved.</div>
      </div>
    </footer>
  );
}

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
      <Services />
      <Packages onSelectPackage={handleSelectPackage} />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <Contact selectedPkg={selectedPkg} />
      <Footer />
    </div>
  );
}
