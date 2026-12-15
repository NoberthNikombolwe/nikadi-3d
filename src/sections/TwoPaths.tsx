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
          <h2 className="section__title">We are one invitation team,<br />with two ways to deliver</h2>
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

export default TwoPathsSection;
