"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronDown, ChevronUp, Mail, Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState("section-1");
  const [expandedMobileSection, setExpandedMobileSection] = useState<string | null>("section-1");

  const sections = [
    {
      id: "section-1",
      title: "1. Information We Collect",
      content: (
        <div className="space-y-6">
          <p>Thank you for using Sajdah. We respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how Sajdah (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) collects, uses, stores, and safeguards your information when you use our mobile application.</p>
          <p>By using Sajdah, you agree to the collection and use of information in accordance with this Privacy Policy.</p>
          
          <div className="border-l-4 border-secondary pl-4 py-1 space-y-4">
            <h4 className="font-bold text-zinc-950 dark:text-zinc-550">Account Information</h4>
            <p className="text-zinc-650 text-sm">If you choose to create an account or sign in, we may collect your Name, Email address, and Google Account information (when using Google Sign-In). This information is used solely for authentication, account management, and synchronizing supported features across your devices.</p>
            
            <h4 className="font-bold text-zinc-950 dark:text-zinc-550 font-display">Location Information</h4>
            <p className="text-zinc-650 text-sm">Sajdah requests access to your device&apos;s location to calculate accurate Prayer Times and determine Qibla Direction. Your location is processed only to provide these features and is not sold or shared for advertising purposes.</p>

            <h4 className="font-bold text-zinc-950 dark:text-zinc-550 font-display">Prayer Tracking Data</h4>
            <p className="text-zinc-650 text-sm font-sans">If you use Prayer Tracking, Sajdah stores information such as prayer completion records, history, and streaks. This information is stored locally on your device and may be synchronized with your account if you choose to sign in.</p>

            <h4 className="font-bold text-zinc-950 dark:text-zinc-550 font-display">Quran Preferences</h4>
            <p className="text-zinc-650 text-sm font-sans">Sajdah stores personal preferences including last reading position, bookmarked verses, font size, and reading layouts. These preferences are stored locally on your device.</p>

            <h4 className="font-bold text-zinc-950 dark:text-zinc-550 font-display">Tasbeeh Data</h4>
            <p className="text-zinc-650 text-sm font-sans">The application stores digital Tasbeeh sessions, custom Dhikr, and counter progress. This information is stored locally unless synchronization is enabled through your account.</p>
          </div>
        </div>
      ),
    },
    {
      id: "section-2",
      title: "2. How We Use Your Information",
      content: (
        <div className="space-y-4">
          <p>We use the information we collect to provide essential services and enhance your application experience:</p>
          <ul className="list-disc pl-5 space-y-2 text-zinc-650 text-sm">
            <li>Provide core Islamic features and services.</li>
            <li>Calculate accurate local Prayer Times.</li>
            <li>Display Qibla direction based on magnetic/GPS fields.</li>
            <li>Synchronize supported user data across devices securely.</li>
            <li>Save your customized preferences, display themes, and languages.</li>
            <li>Improve application performance, log errors, and prevent crashes.</li>
            <li>Maintain account security and respond to your direct support inquiries.</li>
          </ul>
        </div>
      ),
    },
    {
      id: "section-3",
      title: "3. Guest Mode",
      content: (
        <div className="space-y-4">
          <p>Sajdah allows users to access many features without creating an account.</p>
          <p>When using Guest Mode:</p>
          <ul className="list-disc pl-5 space-y-2 text-zinc-650 text-sm">
            <li>Your user preferences and tracking records remain stored locally on your device.</li>
            <li>Cloud synchronization, backups, and cross-device syncing are not available.</li>
            <li>You can continue using core Islamic features without registration or submitting personal detail.</li>
          </ul>
        </div>
      ),
    },
    {
      id: "section-4",
      title: "4. Data Storage",
      content: (
        <div className="space-y-4">
          <p>We use secure industry-standard technologies to store your information, including:</p>
          <ul className="list-disc pl-5 space-y-2 text-zinc-650 text-sm">
            <li><strong>Firebase Authentication:</strong> Secure authentication gateway.</li>
            <li><strong>Firebase Cloud Firestore:</strong> Synchronized cloud storage database.</li>
            <li><strong>Hive Local Database:</strong> Fast, encrypted, client-side caching database.</li>
            <li><strong>SharedPreferences:</strong> Key-value local storage settings persistence.</li>
          </ul>
          <p>These technologies help securely store your preferences and supported application data.</p>
        </div>
      ),
    },
    {
      id: "section-5",
      title: "5. Notifications",
      content: (
        <div className="space-y-4">
          <p>If you enable notifications, Sajdah may send local alerts for:</p>
          <ul className="list-disc pl-5 space-y-2 text-zinc-650 text-sm">
            <li>Prayer time reminders (Adhan alerts).</li>
            <li>Daily reminders or religious alerts.</li>
          </ul>
          <p>These notifications are generated entirely on your local device to help you stay informed about prayer times. No notifications are sent via push servers unless requested by specific features.</p>
        </div>
      ),
    },
    {
      id: "section-6",
      title: "6. Third-Party Services",
      content: (
        <div className="space-y-4">
          <p>Sajdah uses trusted third-party services to provide certain features. These services may collect and process information according to their own privacy policies:</p>
          <ul className="list-disc pl-5 space-y-2 text-zinc-650 text-sm">
            <li>Firebase Authentication</li>
            <li>Firebase Cloud Firestore</li>
            <li>Google Sign-In</li>
            <li>Google Play Services</li>
          </ul>
          <p className="bg-primary/5 p-4 rounded-xl border border-primary/10 text-primary font-medium text-xs">
            Sajdah does not currently display third-party advertisements and does not use the Android Advertising ID in the current version of the application.
          </p>
        </div>
      ),
    },
    {
      id: "section-7",
      title: "7. Data Sharing",
      content: (
        <div className="space-y-4">
          <p>We do not sell, rent, or trade your personal information.</p>
          <p>We may share information only in the following limited circumstances:</p>
          <ul className="list-disc pl-5 space-y-2 text-zinc-650 text-sm">
            <li>When required by applicable law or legal processes.</li>
            <li>To protect our legal rights, investigate fraud, or prevent security threats.</li>
            <li>With trusted service providers necessary to operate the application, such as Firebase.</li>
          </ul>
        </div>
      ),
    },
    {
      id: "section-8",
      title: "8. Children's Privacy",
      content: (
        <div className="space-y-4">
          <p>Sajdah is intended for a general audience.</p>
          <p>We do not knowingly collect personal information from children in violation of applicable privacy laws. If you believe that a child has provided personal information through the application, please contact us at <a href="mailto:unitechsloutions@gmail.com" className="text-primary font-bold hover:underline">unitechsloutions@gmail.com</a> so that appropriate action can be taken.</p>
        </div>
      ),
    },
    {
      id: "section-9",
      title: "9. Data Security",
      content: (
        <div className="space-y-4">
          <p>We implement reasonable technical and organizational measures to protect your information against unauthorized access, alteration, disclosure, or destruction.</p>
          <p>While we strive to use commercially acceptable methods to safeguard your data, no method of electronic storage or internet transmission is completely secure. We cannot guarantee absolute security.</p>
        </div>
      ),
    },
    {
      id: "section-10",
      title: "10. Your Rights",
      content: (
        <div className="space-y-4">
          <p>Depending on your jurisdiction, you may have the right to access, correct, update, or request deletion of your personal information and cloud account.</p>
          <p>You may also remove locally stored information at any time by clearing the application&apos;s cached storage data or uninstalling the application from your device.</p>
          <p>To request permanent deletion of your cloud-saved account data, visit our dedicated <Link href="/delete-account" className="text-primary font-bold hover:underline">Delete Account</Link> page.</p>
        </div>
      ),
    },
    {
      id: "section-11",
      title: "11. Changes to This Privacy Policy",
      content: (
        <div className="space-y-4">
          <p>We may update our Privacy Policy from time to time.</p>
          <p>Any changes will become effective immediately upon publication of the updated Privacy Policy on this page. We encourage users to review this Privacy Policy periodically. Continued use of Sajdah after any changes indicates your acceptance of the revised Privacy Policy.</p>
        </div>
      ),
    },
    {
      id: "section-12",
      title: "12. Contact Us",
      content: (
        <div className="space-y-6">
          <p>If you have any questions, concerns, or requests regarding this Privacy Policy or the use of Sajdah, please contact us:</p>
          <div className="bg-bg-alt p-6 rounded-2xl border border-zinc-150 space-y-4 text-sm">
            <div>
              <span className="block text-xs text-zinc-500 font-semibold uppercase tracking-wider mb-0.5">App Name</span>
              <span className="font-bold text-zinc-900">Sajdah</span>
            </div>
            <div>
              <span className="block text-xs text-zinc-500 font-semibold uppercase tracking-wider mb-0.5">Developer</span>
              <span className="font-bold text-zinc-900">AM Mobile Apps</span>
            </div>
            <div>
              <span className="block text-xs text-zinc-500 font-semibold uppercase tracking-wider mb-1">Support Email</span>
              <a href="mailto:unitechsloutions@gmail.com" className="inline-flex items-center gap-1.5 text-primary hover:underline font-bold break-all">
                <Mail size={14} className="flex-shrink-0" />
                <span>unitechsloutions@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      ),
    },
  ];

  // Monitor scroll to highlight active sidebar item on desktop
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileSection = (id: string) => {
    if (expandedMobileSection === id) {
      setExpandedMobileSection(null);
    } else {
      setExpandedMobileSection(id);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-zinc-800">
      <Navbar />

      <main className="flex-grow pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Back button */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-zinc-500 hover:text-primary text-sm font-semibold transition-colors mb-6 group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </Link>

          {/* Title Header */}
          <div className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-zinc-150 pb-8">
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 font-display">
                Privacy Policy for Sajdah
              </h1>
              <p className="text-zinc-550 text-sm font-medium">
                Effective Date: August 2, 2026
              </p>
            </div>
            <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-primary/5 text-primary flex items-center justify-center">
              <Shield size={36} className="text-primary" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* DESKTOP STICKY SIDEBAR NAVIGATION */}
            <aside className="hidden lg:block lg:col-span-4 sticky top-24 max-h-[calc(100vh-140px)] overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-zinc-200">
              <div className="bg-bg-alt rounded-3xl border border-zinc-100 p-6 space-y-4">
                <h3 className="font-extrabold text-zinc-900 text-sm uppercase tracking-wider mb-2 font-display">
                  Table of Contents
                </h3>
                <nav className="flex flex-col gap-1.5">
                  {sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className={`text-xs font-semibold py-2 px-3 rounded-lg transition-all ${
                        activeSection === section.id
                          ? "bg-primary text-white font-bold"
                          : "text-zinc-650 hover:bg-zinc-100 hover:text-zinc-900"
                      }`}
                    >
                      {section.title}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* LEGAL CONTENT CARD LAYOUT */}
            <div className="lg:col-span-8 space-y-8">
              {/* MOBILE ACCORDION NAVIGATION */}
              <div className="lg:hidden space-y-4">
                {sections.map((section) => {
                  const isOpen = expandedMobileSection === section.id;
                  return (
                    <div
                      key={section.id}
                      className="border border-zinc-100 rounded-2xl overflow-hidden bg-white shadow-sm"
                    >
                      <button
                        onClick={() => toggleMobileSection(section.id)}
                        className="w-full flex items-center justify-between p-5 text-left font-bold text-sm sm:text-base font-display text-zinc-900 bg-bg-alt hover:bg-zinc-100 transition-colors"
                      >
                        <span>{section.title}</span>
                        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </button>
                      
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: "auto" }}
                            exit={{ height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="p-5 border-t border-zinc-100 text-sm text-zinc-650 leading-relaxed space-y-4">
                              {section.content}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* DESKTOP FULL SECTIONS VIEW */}
              <div className="hidden lg:flex flex-col gap-10">
                {sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className={`p-8 rounded-3xl bg-white border transition-all duration-300 ${
                      activeSection === section.id
                        ? "border-primary/20 shadow-md ring-1 ring-primary/5"
                        : "border-zinc-150/70"
                    }`}
                  >
                    <h2 className="text-xl font-bold text-zinc-900 font-display mb-6 border-b border-zinc-100 pb-3">
                      {section.title}
                    </h2>
                    <div className="text-sm text-zinc-650 leading-relaxed">
                      {section.content}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
