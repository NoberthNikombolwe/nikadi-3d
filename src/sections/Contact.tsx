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
import { useSwahili } from "../useLang";
import GlassCard from "../components/GlassCard";

const PKG_OPTIONS: Record<string, string> = {
  BASIC: "Basic – 800 Tsh",
  STANDARD: "Standard – 1,000 Tsh",
  PREMIUM: "Premium – 1,200 Tsh",
  EXCLUSIVE: "Exclusive – 1,500 Tsh",
};

function ContactSection({ selectedPkg }: { selectedPkg: string }) {
  const sw = useSwahili();
  const [form, setForm] = useState({ name: "", phone: "", email: "", event: "", pkg: "", message: "" });
  const [sent, setSent] = useState(false);
  const pkgRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    if (selectedPkg && PKG_OPTIONS[selectedPkg]) {
      setForm((prev) => ({ ...prev, pkg: PKG_OPTIONS[selectedPkg] }));
      setTimeout(() => {
        if (pkgRef.current) {
          pkgRef.current.focus();
          pkgRef.current.style.boxShadow = "0 0 12px rgba(37,99,235,0.5)";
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
            <span translate="no">{sw ? "Chat Nasi WhatsApp" : "Chat on WhatsApp"}</span>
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

export default ContactSection;
