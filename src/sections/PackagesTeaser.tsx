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

const pkgTiers = [
  { name: "Basic", price: "800", key: "eCard design & delivery to event host" },
  { name: "Standard", price: "1,000", key: "WhatsApp & SMS to all guests, QR scanning" },
  { name: "Premium", price: "1,200", key: "+ confirmation calls, attendance tracking", popular: true },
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
              whileHover={{ y: -4 }}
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

export default PackagesTeaser;
