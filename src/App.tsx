import React, { lazy, useEffect, useState } from "react";
import { ArrowRight, Home, Image, Tag, ListChecks, MessageCircle } from "lucide-react";
import logoSvg from "./logo.svg";
import Hero from "./sections/Hero";
import Translate from "./components/Translate";
import { useSwahili } from "./useLang";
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

const links = [
  { label: "Home", href: "#home", icon: Home },
  { label: "eCards", href: "#ecards", icon: Image },
  { label: "Packages", href: "#packages", icon: Tag },
  { label: "How It Works", href: "#how-it-works", icon: ListChecks },
  { label: "Contact", href: "#contact", icon: MessageCircle },
];

function Navbar() {
  const sw = useSwahili();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner">
        <a href="#home" className="navbar__logo">
          <img src={logoSvg} alt="Nikadi" className="logo-icon" />
          <span translate="no">NIKADI</span>
        </a>
        <div className="navbar__links">
          {links.slice(0, 4).map((l) => (
            <a key={l.label} href={l.href} className="navbar__link">
              {l.label}
            </a>
          ))}
        </div>
        <div className="navbar__actions">
          <Translate />
          <a href="#contact" className="navbar__cta">
            <span translate="no">{sw ? "Anza Sasa" : "Get Started"}</span> <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </nav>
  );
}

// Phones and tablets: fixed bottom tab bar instead of a hamburger menu.
function BottomNav() {
  const [active, setActive] = useState("#home");
  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.4;
      let cur = "#home";
      for (const l of links) {
        const el = document.querySelector(l.href);
        if (el && el.getBoundingClientRect().top <= line) cur = l.href;
      }
      setActive(cur);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav className="bottomnav" aria-label="Main">
      {links.map(({ label, href, icon: Icon }) => (
        <a
          key={href}
          href={href}
          className={`bottomnav__item ${active === href ? "is-active" : ""}`}
          aria-current={active === href ? "page" : undefined}
          onClick={() => setActive(href)}
        >
          <Icon size={20} />
          <span>{label === "How It Works" ? "How" : label}</span>
        </a>
      ))}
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
      <BottomNav />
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
