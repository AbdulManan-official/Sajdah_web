"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowDownToLine } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll spy logic for homepage sections
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 200; // offset for navbar height & scroll target triggers

      const featuresSection = document.getElementById("features");
      const screenshotsSection = document.getElementById("screenshots");

      const featuresOffset = featuresSection ? featuresSection.offsetTop : 9999;
      const screenshotsOffset = screenshotsSection ? screenshotsSection.offsetTop : 9999;

      if (scrollPosition >= screenshotsOffset) {
        setActiveSection("screenshots");
      } else if (scrollPosition >= featuresOffset) {
        setActiveSection("features");
      } else {
        setActiveSection("home");
      }
    };

    window.addEventListener("scroll", handleScrollSpy);
    // Initial check
    handleScrollSpy();
    
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Features", href: "/#features" },
    { name: "Screenshots", href: "/#screenshots" },
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Delete Account", href: "/delete-account" },
  ];

  const isActive = (href: string) => {
    if (pathname !== "/") {
      return pathname === href;
    }
    
    // On the home page, determine active section via scroll position
    if (href === "/") return activeSection === "home";
    if (href === "/#features") return activeSection === "features";
    if (href === "/#screenshots") return activeSection === "screenshots";
    return false;
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-border-custom/50 py-3 shadow-sm"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo & Name */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden shadow-md group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/assets/logo.png"
                alt="Sajdah Logo"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-xl font-bold tracking-tight text-primary dark:text-white font-display">
              Sajdah
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-semibold relative py-1 transition-colors duration-250 ${
                    active
                      ? "text-primary dark:text-secondary"
                      : "text-zinc-650 hover:text-primary dark:text-zinc-300 dark:hover:text-secondary"
                  }`}
                >
                  <span>{link.name}</span>
                  {active && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary dark:bg-secondary rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Download CTA Button */}
          <div className="hidden md:block">
            <Link
              href="/#download"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white font-medium text-sm py-2.5 px-5 rounded-full shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <ArrowDownToLine size={16} className="text-secondary" />
              <span>Download App</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[70px] z-40 md:hidden bg-white/95 dark:bg-zinc-950/95 backdrop-blur-lg border-b border-border-custom shadow-xl px-6 py-8 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-base font-bold py-2 border-b border-zinc-100 dark:border-zinc-800 transition-colors ${
                      active
                        ? "text-primary dark:text-secondary"
                        : "text-zinc-800 dark:text-zinc-200 hover:text-primary dark:hover:text-secondary"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
            <Link
              href="/#download"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-light text-white font-semibold py-3 px-6 rounded-xl shadow-md transition-all duration-200"
            >
              <ArrowDownToLine size={18} className="text-secondary" />
              <span>Download Sajdah</span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
