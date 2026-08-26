"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Clock,
  BookOpen,
  CheckCircle2,
  Compass,
  Fingerprint,
  Calendar,
  Heart,
  Quote,
  Sparkles,
  Moon,
  Languages,
  BookMarked,
  Zap,
  Check,
  Star,
  Download,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PhoneMockup from "../components/PhoneMockup";
import FeatureCard from "../components/FeatureCard";

export default function Home() {
  // Slideshow state
  const [activeSlide, setActiveSlide] = useState(0);
  
  // Category state for features section
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Features lists
  const features = [
    {
      icon: <Clock size={28} />,
      title: "Prayer Times",
      description: "Accurate local prayer times calculated with multiple convention methods and GPS support.",
      category: "worship",
    },
    {
      icon: <BookOpen size={28} />,
      title: "Holy Quran",
      description: "Read, bookmark, and explore the Holy Quran with translations and readable layouts.",
      category: "worship",
    },
    {
      icon: <CheckCircle2 size={28} />,
      title: "Prayer Tracking",
      description: "Log your daily prayers, establish healthy habits, and view historical prayer streaks.",
      category: "habits",
    },
    {
      icon: <Compass size={28} />,
      title: "Qibla Finder",
      description: "A highly accurate, interactive visual compass to locate the Qibla from anywhere in the world.",
      category: "worship",
    },
    {
      icon: <Fingerprint size={28} />,
      title: "Digital Tasbeeh",
      description: "A modern digital counter to perform your Dhikr, count sessions, and set custom goals.",
      category: "habits",
    },
    {
      icon: <Calendar size={28} />,
      title: "Islamic Calendar",
      description: "Track Hijri dates, Islamic holidays, and special religious events throughout the year.",
      category: "utilities",
    },
    {
      icon: <Heart size={28} />,
      title: "Daily Duas",
      description: "Access a rich collection of authentic Duas for every occasion, complete with translations.",
      category: "habits",
    },
    {
      icon: <Quote size={28} />,
      title: "Daily Hadith",
      description: "Receive daily inspirational sayings from the Prophet Muhammad (PBUH) to guide your day.",
      category: "habits",
    },
    {
      icon: <BookMarked size={28} />,
      title: "Daily Quran Verse",
      description: "Receive wisdom from a curated daily Quranic verse with translation and tafsir options.",
      category: "habits",
    },
    {
      icon: <Sparkles size={28} />,
      title: "99 Names of Allah",
      description: "Learn and reflect on the beautiful names of Allah (Asma-ul-Husna) with meanings and benefits.",
      category: "worship",
    },
    {
      icon: <Moon size={28} />,
      title: "Dark & Light Theme",
      description: "Elegant UI options designed for comfortable daytime reading and soothing night view.",
      category: "utilities",
    },
    {
      icon: <Languages size={28} />,
      title: "English & Urdu Languages",
      description: "Fully localized content in English and Urdu, switching effortlessly inside the settings.",
      category: "utilities",
    },
  ];

  // Screenshots data
  const screenshots = [
    { src: "/assets/11.png", title: "Splash & Overview", subtitle: "A warm and premium welcome." },
    { src: "/assets/22.png", title: "Home Dashboard", subtitle: "Quick access to all Islamic tools." },
    { src: "/assets/33.png", title: "Holy Quran Reader", subtitle: "Clean typography with translations." },
    { src: "/assets/44.png", title: "Prayer Times & Notifications", subtitle: "Highly accurate local times." },
    { src: "/assets/55.png", title: "Explore Section", subtitle: "Dua library, Tasbeeh counter, & settings." },
    { src: "/assets/66.png", title: "Profile & History", subtitle: "Track your prayers and habits." },
  ];

  // Why choose Sajdah cards
  const reasons = [
    {
      icon: <Clock className="text-secondary" size={24} />,
      title: "Accurate Prayer Times",
      description: "Automated calculations combined with GPS coordination provide pinpoint accuracy based on your custom method selection.",
    },
    {
      icon: <BookOpen className="text-secondary" size={24} />,
      title: "Beautiful Quran Reading",
      description: "Experience the Holy Quran with high-readability fonts, quick translations, custom bookmarking, and local data persistence.",
    },
    {
      icon: <Zap className="text-secondary" size={24} />,
      title: "Offline Support",
      description: "Access your Quran history, tasbeeh progress, settings, and daily duas offline, even without an active internet connection.",
    },
    {
      icon: <Star className="text-secondary" size={24} />,
      title: "Modern Islamic Experience",
      description: "Elegant emerald and gold aesthetics inspired by modern minimalist designs, completely free of intrusive advertisements.",
    },
  ];

  // Filter features
  const filteredFeatures = selectedCategory === "all"
    ? features
    : features.filter((f) => f.category === selectedCategory);

  // Autoslide slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % screenshots.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [screenshots.length]);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow pt-24">
        
        {/* HERO SECTION */}
        <section className="relative overflow-hidden py-16 lg:py-28 bg-gradient-to-b from-primary/5 via-white to-white">
          {/* Subtle geometric background pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#0B3D2E_1.5px,transparent_1.5px)] [background-size:24px_24px]" />
          
          <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Hero Details */}
            <div className="lg:col-span-6 text-center lg:text-left flex flex-col items-center lg:items-start">
              {/* App Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-semibold text-xs mb-8"
              >
                <Sparkles size={14} className="text-secondary" />
                <span>The Premium Islamic Experience</span>
              </motion.div>

              {/* Title & Tagline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-zinc-900 leading-[1.1] font-display"
              >
                Sajdah
                <span className="block text-2xl sm:text-3xl lg:text-4xl text-primary font-medium mt-3 font-sans">
                  Your Complete Islamic Companion
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-zinc-655 text-base sm:text-lg leading-relaxed mt-6 max-w-xl text-center lg:text-left"
              >
                Prayer Times, Holy Quran, Qibla Finder, Prayer Tracking, Digital Tasbeeh, Daily Duas, Islamic Calendar, and more — all in one beautifully designed app.
              </motion.p>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center gap-4 mt-10 w-full sm:w-auto"
              >
                {/* Download Google Play */}
                <a
                  href="https://play.google.com/store/apps/details?id=com.ammobileapps.sajdah"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary-light text-white font-semibold py-3.5 px-7 rounded-full shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                >
                  <Download size={18} className="text-secondary" />
                  <span>Get it on Google Play</span>
                </a>

                {/* Secondary Links */}
                <div className="flex items-center gap-5">
                  <Link
                    href="/privacy-policy"
                    className="text-zinc-600 hover:text-primary font-semibold text-sm transition-colors"
                  >
                    Privacy Policy
                  </Link>
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-300" />
                  <Link
                    href="/delete-account"
                    className="text-zinc-600 hover:text-primary font-semibold text-sm transition-colors"
                  >
                    Delete Account
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Right Hero Poster Slideshow (Full 3:2 aspect ratios, no overlaps or mockups) */}
            <div className="lg:col-span-6 w-full flex flex-col items-center justify-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative w-full max-w-[520px] aspect-[3/2] rounded-[24px] shadow-2xl bg-white border border-zinc-150 overflow-hidden after:content-[''] after:absolute after:-inset-4 after:-z-10 after:bg-primary/10 after:blur-2xl after:rounded-[30px]"
              >
                {/* Fading image view */}
                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-zinc-50">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSlide}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="relative w-full h-full"
                    >
                      <Image
                        src={screenshots[activeSlide].src}
                        alt={screenshots[activeSlide].title}
                        fill
                        sizes="(max-width: 768px) 100vw, 520px"
                        priority
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Dots indicator overlays */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20 bg-black/40 backdrop-blur-sm px-3.5 py-2 rounded-full">
                  {screenshots.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveSlide(idx)}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                        activeSlide === idx ? "bg-secondary scale-125" : "bg-white/50 hover:bg-white"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </motion.div>
              
              {/* Caption under slide */}
              <div className="text-center mt-4">
                <span className="text-xs font-semibold text-zinc-400">
                  Preview: {screenshots[activeSlide].title} — {screenshots[activeSlide].subtitle}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES GRID SECTION */}
        <section id="features" className="py-24 bg-white relative overflow-hidden">
          {/* Subtle background circles for depth */}
          <div className="absolute -left-48 top-1/3 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -right-48 bottom-1/3 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-secondary font-bold text-xs uppercase tracking-widest bg-secondary/10 px-3 py-1.5 rounded-full">
                App Features
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 mt-4 font-display">
                Everything You Need For Your Daily Prayers & Devotion
              </h2>
              <p className="text-zinc-650 text-base mt-4 leading-relaxed">
                Sajdah is built with a feature-rich, high-performance toolkit, crafted with the best-in-class modern standards to support your journey.
              </p>
            </div>

            {/* Premium Category Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-3 mb-16 max-w-2xl mx-auto">
              {[
                { id: "all", label: "All Features" },
                { id: "worship", label: "Core Worship" },
                { id: "habits", label: "Daily Habits" },
                { id: "utilities", label: "App Experience" },
              ].map((category) => {
                const isActive = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className="relative px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 overflow-hidden cursor-pointer"
                  >
                    {/* Background slide animation for active tab */}
                    {isActive && (
                      <motion.div
                        layoutId="activeTabPill"
                        className="absolute inset-0 bg-primary shadow-md shadow-primary/15 rounded-full z-0"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className={`relative z-10 transition-colors duration-300 ${
                      isActive ? "text-white" : "text-zinc-600 hover:text-zinc-900"
                    }`}>
                      {category.label}
                    </span>
                    {!isActive && (
                      <div className="absolute inset-0 bg-zinc-50 border border-zinc-150 rounded-full -z-10" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feature Cards Grid (Animate Layout Changes) */}
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredFeatures.map((feature, idx) => (
                  <motion.div
                    key={feature.title}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.35 }}
                    className="h-full"
                  >
                    <FeatureCard
                      icon={feature.icon}
                      title={feature.title}
                      description={feature.description}
                      delay={idx * 0.04}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* APP SCREENSHOWCASE SECTION */}
        <section id="screenshots" className="py-24 bg-bg-alt border-y border-zinc-100">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-primary font-bold text-xs uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full">
                Interactive Showcase
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 mt-4 font-display">
                Explore The Sajdah Interface
              </h2>
              <p className="text-zinc-650 text-base mt-4 leading-relaxed">
                Take a closer look at the gorgeous design style, clear indicators, and beautiful Arabic typography integrated inside the Sajdah app.
              </p>
            </div>

            {/* Mobile Horizontal Carousel */}
            <div className="flex md:hidden overflow-x-auto gap-6 pb-8 scroll-smooth snap-x snap-mandatory scrollbar-thin scrollbar-thumb-primary/20">
              {screenshots.map((screen, idx) => (
                <div key={screen.title} className="snap-center shrink-0 w-[290px] flex flex-col items-center">
                  <PhoneMockup
                    src={screen.src}
                    alt={screen.title}
                    className="w-[260px]"
                    glowColor={idx % 2 === 0 ? "primary" : "secondary"}
                  />
                  <h3 className="text-base font-bold text-zinc-800 font-display mt-6 mb-1 text-center">
                    {screen.title}
                  </h3>
                  <p className="text-xs text-zinc-500 text-center">
                    {screen.subtitle}
                  </p>
                </div>
              ))}
            </div>

            {/* Desktop Clean Grid */}
            <div className="hidden md:grid grid-cols-3 gap-8 items-start">
              {screenshots.map((screen, idx) => (
                <div
                  key={screen.title}
                  className="flex flex-col items-center bg-white border border-zinc-155 rounded-[28px] p-4 shadow-sm hover:shadow-lg transition-all duration-300 group"
                >
                  <PhoneMockup
                    src={screen.src}
                    alt={screen.title}
                    glowColor={idx % 2 === 0 ? "primary" : "secondary"}
                    delay={(idx % 3) * 0.1}
                  />
                  <div className="text-center mt-5 max-w-[280px]">
                    <h3 className="text-base font-extrabold text-zinc-900 font-display mb-1 group-hover:text-primary transition-colors">
                      {screen.title}
                    </h3>
                    <p className="text-[11px] text-zinc-500 font-medium">
                      {screen.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE SAJDAH SECTION */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              {/* Left text */}
              <div className="lg:col-span-5 flex flex-col items-start text-left">
                <span className="text-secondary font-bold text-xs uppercase tracking-widest bg-secondary/10 px-3 py-1.5 rounded-full mb-4">
                  Why Choose Sajdah
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 font-display leading-snug">
                  Crafted With Pure Sincerity & Modern Standards
                </h2>
                <p className="text-zinc-650 text-base mt-6 leading-relaxed">
                  Unlike bloated applications that distract you from prayer with heavy advertising and complex setups, Sajdah offers a premium, modern experience designed to encourage daily connection with Allah.
                </p>

                {/* Interactive checkmarks */}
                <div className="flex flex-col gap-4 mt-8">
                  {[
                    "Calculated and verified prayer accuracy",
                    "Offline-first layout for privacy and convenience",
                    "Beautifully tailored Arabic and Urdu fonts",
                    "Absolutely zero distracting display advertisements",
                  ].map((text) => (
                    <div key={text} className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                        <Check size={12} className="stroke-[3]" />
                      </div>
                      <span className="text-zinc-700 text-sm font-semibold">{text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Reason Grid */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {reasons.map((reason, idx) => (
                  <motion.div
                    key={reason.title}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="p-8 rounded-3xl bg-bg-alt border border-zinc-100/80 hover:bg-white hover:shadow-lg hover:border-primary/10 transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/5 text-primary flex items-center justify-center mb-6">
                      {reason.icon}
                    </div>
                    <h3 className="text-lg font-bold text-zinc-900 font-display mb-2">
                      {reason.title}
                    </h3>
                    <p className="text-zinc-650 text-sm leading-relaxed">
                      {reason.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* DOWNLOAD SECTION (CTA) */}
        <section id="download" className="relative py-20 lg:py-28 overflow-hidden bg-primary text-white">
          {/* Visual effects */}
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#ffffff_2px,transparent_2px)] [background-size:32px_32px]" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center relative z-10">
            {/* App Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative w-20 h-20 rounded-3xl overflow-hidden shadow-2xl border border-white/20 mb-8"
            >
              <Image
                src="/assets/logo.png"
                alt="Sajdah Large Logo"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Header */}
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-display text-white"
            >
              Download Sajdah Today
            </motion.h2>

            {/* Text description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-zinc-300 text-base sm:text-lg mt-6 max-w-xl leading-relaxed"
            >
              Begin your premium, ad-free Islamic experience. Download Sajdah from Google Play Store or join our upcoming iOS app ecosystem.
            </motion.p>

            {/* Store buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-5 mt-10 w-full sm:w-auto"
            >
              {/* Google Play Store */}
              <a
                href="https://play.google.com/store/apps/details?id=com.ammobileapps.sajdah"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center gap-4 bg-white hover:bg-zinc-100 text-zinc-950 font-semibold py-3.5 px-8 rounded-full shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <svg viewBox="0 0 512 512" className="w-6 h-6 fill-current">
                  <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58-33.3-60.7 60.7 60.7 60.7 58-33.3c17.5-10 29.8-28.5 29.8-49.4t-12.3-39.4zM325.3 277.7l60.1 60.1L104.6 499l220.7-221.3z" />
                </svg>
                <div className="text-left">
                  <span className="block text-[10px] text-zinc-500 font-semibold uppercase tracking-wider leading-none">Get it on</span>
                  <span className="text-sm font-bold">Google Play</span>
                </div>
              </a>

              {/* iOS App Store (Placeholder) */}
              <div className="w-full sm:w-auto relative group">
                <div className="inline-flex items-center gap-4 bg-primary-dark/80 text-zinc-400 font-semibold py-3.5 px-8 rounded-full shadow-lg border border-white/10 opacity-70 cursor-not-allowed">
                  <svg viewBox="0 0 384 512" className="w-6 h-6 fill-current">
                    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-48.7-22.9-84.5-22.9-47.2 0-90.9 26.9-115.4 69.4-50.7 87.8-12.9 217.9 35.7 288.7 23.8 34.3 52.3 72.3 89.8 71 36-1.5 50.3-23.2 92.2-23.2 42.2 0 55.1 23.2 92.5 22.4 38-1 63.8-34.8 87.4-69.4 27.2-39.7 38.5-78.2 39-80.2-1.2-.5-74.6-28.7-74.8-111.4zM280.7 74.4c16.1-19.6 27.2-46.9 24.2-74.4-23.8 1-52.7 15.9-69.8 35.8-15 17.5-28.2 45.3-24.7 72.3 26.3 2 54.3-14.1 70.3-33.7z" />
                  </svg>
                  <div className="text-left">
                    <span className="block text-[10px] text-zinc-500 font-semibold uppercase tracking-wider leading-none">Coming soon to</span>
                    <span className="text-sm font-bold">App Store</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
