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

const features = [
  { icon: Sparkles, title: "Premium eCard Design", desc: "We design beautiful, custom digital invitation cards for your specific event and style.", color: "#ffd700" },
  { icon: MessageCircle, title: "WhatsApp & SMS", desc: "We send invitations directly to every guest's phone via WhatsApp and SMS at the same time.", color: "#25d366" },
  { icon: Phone, title: "Confirmation Calls", desc: "We personally call recipients to confirm they received and opened their invitation.", color: "#4169e1" },
  { icon: Bell, title: "Event Reminders", desc: "We send reminder messages to all your guests the day before your event.", color: "#00bcd4" },
  { icon: QrCode, title: "Smart QR Check-In", desc: "On event day, our team scans each guest's unique QR code for seamless entry.", color: "#e91e63" },
  { icon: BarChart2, title: "Guest Insights", desc: "We give you real-time delivery confirmation and attendance tracking so you're never in the dark.", color: "#ff9800" },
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
          <p className="section__sub">Everything your event needs, handled by us professionally from first invite to final arrival.</p>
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

export default FeaturesGrid;
