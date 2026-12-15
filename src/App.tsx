import React, { lazy, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import logoSvg from "./logo.svg";
import Hero from "./sections/Hero";
import Translate from "./components/Translate";
import { Deferred, scrollToHash } from "./lazy";
import "./App.css";

// Only the hero is in the first download. Every section below is its own chunk,
// fetched when it is about to scroll into view.
const Intro = lazy(() => import("./sections/Intro"));
const PackagesTeaser = lazy(() => import("./sections/PackagesTeaser"));
const CardShowcase = lazy(() => import("./sections/CardShowcase"));
const TwoPaths = lazy(() => import("./sections/TwoPaths"));
const Features = lazy(() => import("./sections/Features"));
const FullPricing = lazy(() => import("./sections/FullPricing"));
const WhatsAppDemo = lazy(() => import("./sections/WhatsAppDemo"));
const EventJourney = lazy(() => import("./sections/EventJourney"));
const Testimonials = lazy(() => import("./sections/Testimonials"));
const FAQ = lazy(() => import("./sections/FAQ"));
const Contact = lazy(() => import("./sections/Contact"));
const Footer = lazy(() => import("./sections/Footer"));

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu first (its collapse would cancel a smooth scroll), then scroll.
  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => scrollToHash(href), 350);
  };

  const links = [
    { label: "Home", href: "#home" },
    { label: "eCards", href: "#ecards" },
    { label: "Packages", href: "#packages" },
    { label: "How It Works", href: "#how-it-works" },
  ];

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner">
        <a href="#home" className="navbar__logo">
          <img src={logoSvg} alt="Nikadi" className="logo-icon" />
          <span translate="no">NIKADI</span>
        </a>
        <div className="navbar__links">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="navbar__link">
              {l.label}
            </a>
          ))}
        </div>
        <div className="navbar__actions">
          <Translate />
          <a href="#contact" className="navbar__cta">
            Get Started <ArrowRight size={14} />
          </a>
          <button className="navbar__burger" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="navbar__mobile"
          >
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="navbar__mobile-link"
                onClick={(e) => goTo(e, l.href)}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className="navbar__mobile-link navbar__mobile-cta"
              onClick={(e) => goTo(e, "#contact")}
            >
              Get Started
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default function App() {
  const [selectedPkg, setSelectedPkg] = useState("");

  const handleSelectPackage = (pkg: string) => {
    setSelectedPkg(pkg);
    scrollToHash("#contact");
  };

  useEffect(() => {
    // Any in-page link (hero buttons, footer...) may point at a section that is not loaded yet.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const hash = a.getAttribute("href") ?? "";
      if (hash.length < 2) return;
      e.preventDefault();
      scrollToHash(hash);
    };
    document.addEventListener("click", onClick);
    // Opened with a #section in the address (e.g. /#packages)
    if (window.location.hash.length > 1) scrollToHash(window.location.hash, false);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Deferred minHeight={900}><Intro /></Deferred>
      <Deferred minHeight={520}><PackagesTeaser /></Deferred>
      <Deferred minHeight={900}><CardShowcase /></Deferred>
      <Deferred minHeight={600}><TwoPaths /></Deferred>
      <Deferred minHeight={800}><Features /></Deferred>
      <Deferred minHeight={800}><FullPricing onSelectPackage={handleSelectPackage} /></Deferred>
      <Deferred minHeight={600}><WhatsAppDemo /></Deferred>
      <Deferred minHeight={900}><EventJourney /></Deferred>
      <Deferred minHeight={800}><Testimonials /></Deferred>
      <Deferred minHeight={700}><FAQ /></Deferred>
      <Deferred minHeight={1000}><Contact selectedPkg={selectedPkg} /></Deferred>
      <Deferred minHeight={200}><Footer /></Deferred>
    </div>
  );
}
