import Link from "next/link";
import Image from "next/image";
import { Mail, ShieldCheck, UserMinus, Home } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white border-t border-primary-light/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          {/* Logo & Brand Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-2xl overflow-hidden shadow-lg border border-white/20">
                <Image
                  src="/assets/logo.png"
                  alt="Sajdah Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-2xl font-bold tracking-wider text-white font-display">
                Sajdah
              </span>
            </div>
            <p className="text-zinc-300 text-sm max-w-sm">
              Your Complete Islamic Companion. Helping you stay connected to your faith, tracking prayers, reading the Holy Quran, and finding the Qibla - anytime, anywhere.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center gap-4">
            <h4 className="text-secondary font-bold text-lg font-display">Quick Links</h4>
            <div className="flex flex-col items-center gap-3">
              <Link
                href="/"
                className="flex items-center gap-2 text-zinc-300 hover:text-secondary text-sm transition-colors duration-200"
              >
                <Home size={16} />
                <span>Home</span>
              </Link>
              <Link
                href="/privacy-policy"
                className="flex items-center gap-2 text-zinc-300 hover:text-secondary text-sm transition-colors duration-200"
              >
                <ShieldCheck size={16} />
                <span>Privacy Policy</span>
              </Link>
              <Link
                href="/delete-account"
                className="flex items-center gap-2 text-zinc-300 hover:text-secondary text-sm transition-colors duration-200"
              >
                <UserMinus size={16} />
                <span>Delete Account</span>
              </Link>
            </div>
          </div>

          {/* Support Info */}
          <div className="flex flex-col items-center md:items-end text-center md:text-right gap-4">
            <h4 className="text-secondary font-bold text-lg font-display">Support & Contact</h4>
            <p className="text-zinc-300 text-sm">
              Have questions, issues, or feedback? Reach out to us directly.
            </p>
            <a
              href="mailto:unitechsloutions@gmail.com"
              className="inline-flex items-center gap-3 bg-primary-light/40 hover:bg-primary-light/80 text-secondary border border-secondary/35 font-medium text-sm py-2.5 px-5 rounded-full transition-all duration-300"
            >
              <Mail size={16} className="text-secondary" />
              <span>unitechsloutions@gmail.com</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-light/50 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-center gap-4 text-xs text-zinc-400">
          <p>
            &copy; {currentYear} Sajdah App. Developed by AM Mobile Apps. All Rights Reserved.
          </p>
          <p className="flex items-center gap-1.5 justify-center">
            Designed for a modern Islamic lifestyle.
          </p>
        </div>
      </div>
    </footer>
  );
}
