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

function Footer() {
  return (
    <footer className="footer glass-card">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img src={logoSvg} alt="Nikadi" className="logo-icon" />
          <div>
            <div className="footer__name">NIKADI</div>
            <div className="footer__tagline">Where Modern Invitations Begin.</div>
          </div>
        </div>
        <div className="footer__links">
          <a href="/privacy-policy.html" className="footer__link">Privacy Policy</a>
          <a href="/terms.html" className="footer__link">Terms of Service</a>
          <a href="/sitemap.html" className="footer__link">Sitemap</a>
          <a href="/robot.html" className="footer__link">For robots &amp; AI agents</a>
        </div>
        <div className="footer__socials">
          <a href="https://www.instagram.com/nikadi_tz/" target="_blank" rel="noopener noreferrer" className="footer__social-link">
            <Instagram size={20} />
          </a>
          <a href="https://www.facebook.com/61583301514369/about/" target="_blank" rel="noopener noreferrer" className="footer__social-link">
            <Facebook size={20} />
          </a>
          <a href="https://wa.me/255750301111" target="_blank" rel="noopener noreferrer" className="footer__social-link footer__social-link--wa">
            <MessageCircle size={20} />
          </a>
        </div>
        <div className="footer__copy">
          <div>© 2026 Nikadi · Dar es Salaam, Tanzania</div>
          <div className="footer__address">Posta House, Floor 1</div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
