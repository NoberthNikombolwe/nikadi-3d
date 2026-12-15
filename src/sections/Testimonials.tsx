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

const testimonials = [
  {
    name: "PhD William Gomera",
    role: "Wedding Client",
    text: "Nikadi made our wedding invitations absolutely stunning! Our guests were amazed by the digital cards and the WhatsApp delivery was so convenient.",
  },
  {
    name: "Happyness Kunambi",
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
    name: "Joseph Mosha",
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

export default Testimonials;
