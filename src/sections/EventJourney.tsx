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
                whileHover={{ y: -3 }}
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

export default EventJourney;
