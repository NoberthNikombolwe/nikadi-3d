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

        </div>
      </div>
    </section>
  );
}

export default WhatsAppDemo;
