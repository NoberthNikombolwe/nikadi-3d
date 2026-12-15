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

export default FAQ;
