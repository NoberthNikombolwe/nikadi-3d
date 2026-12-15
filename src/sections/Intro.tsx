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

function Intro() {
  return (
    <>
      <section className="hero-strip">
        <div className="container hero-strip__grid">
          <a href="#how-it-works" className="hero-strip__feature">
            <div>
              <h3>How does it work?</h3>
              <span>Learn more <ArrowRight size={13} /></span>
            </div>
          </a>
          <div className="hero-strip__panel">
            {[
              { icon: Sparkles, title: "eCard Design", desc: "We design custom digital invitations for your event." },
              { icon: MessageCircle, title: "WhatsApp & SMS", desc: "We deliver straight to every guest's phone." },
              { icon: QrCode, title: "QR Check-In", desc: "We make arrivals seamless with unique guest passes." },
            ].map((s) => (
              <div key={s.title} className="hero-strip__item">
                <div className="hero-strip__icon"><s.icon size={20} /></div>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section about">
        <div className="container">
          <div className="about__grid">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="about__copy"
            >
              <span className="pill-label">About us</span>
              <h2 className="section__title" style={{ textAlign: "left" }}>
                We are Nikadi, the invitation team you can trust
              </h2>
              <p className="about__text">
                We are a Tanzanian digital invitation service based in Dar es Salaam. From the first design to the final guest through the door, we handle every step so you can enjoy your celebration.
              </p>
              <div className="about__cta">
                <CheckCircle size={16} />
                <span>Plan your event with the right tools and a team that cares about it as much as you do.</span>
                <a href="#packages" className="about__cta-btn">Learn more <ArrowRight size={13} /></a>
              </div>
            </motion.div>
            <div className="about__stats">
              {[
                ["120+", "Happy clients who trusted us with their events."],
                ["10K+", "E-cards designed and delivered to guests."],
                ["180+", "Events managed from invite to arrival."],
                ["99%", "Success rate on delivery and check-in."],
              ].map(([num, label]) => (
                <div key={num} className="about__stat">
                  <span className="about__stat-num">{num}</span>
                  <span className="about__stat-label">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Intro;
