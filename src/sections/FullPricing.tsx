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
    popular: false,
    features: [
      "Everything in Basic",
      "WhatsApp & SMS to all guests",
      "QR code scanning on event day",
    ],
  },
  {
    name: "PREMIUM",
    price: "1,200",
    popular: true,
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
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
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

export default FullPricing;
