"use client";

import Link from "next/link";
import { ArrowLeft, UserX, Mail, CheckCircle, HelpCircle, Calendar, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function DeleteAccount() {
  const mailtoString = "mailto:unitechsloutions@gmail.com?subject=Delete%20My%20Sajdah%20Account&body=Hello%20Sajdah%20Support%20Team%2C%0A%0AI%20wish%20to%20permanently%20delete%20my%20Sajdah%20account%20and%20all%20associated%20data.%0A%0AAssociated%20Email%20Address%3A%20%5BPlease%20insert%20your%20account%20email%20here%5D%0A%0AThank%20you.";

  const steps = [
    {
      num: "01",
      title: "Send Deletion Email",
      desc: "Send an email request to our support team with the subject 'Delete My Sajdah Account'.",
    },
    {
      num: "02",
      title: "Verification Process",
      desc: "We verify the email address to confirm ownership and safeguard your security.",
    },
    {
      num: "03",
      title: "Permanent Removal",
      desc: "Once verified, we completely erase your cloud database records and profile data.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white text-zinc-800">
      <Navbar />

      <main className="flex-grow pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          {/* Back link */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-zinc-500 hover:text-primary text-sm font-semibold transition-colors mb-6 group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </Link>

          {/* Header Card */}
          <div className="relative overflow-hidden bg-primary rounded-3xl p-8 sm:p-12 text-white shadow-xl mb-12">
            {/* Design accents */}
            <div className="absolute right-0 bottom-0 opacity-10 translate-x-10 translate-y-10">
              <UserX size={200} />
            </div>

            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-4">
                <h1 className="text-3xl sm:text-4xl font-extrabold font-display leading-tight">
                  Request Account Deletion
                </h1>
                <p className="text-zinc-300 text-sm sm:text-base max-w-lg leading-relaxed">
                  At Sajdah, we respect your privacy and your right to control your personal information. Read on to request the removal of your cloud data.
                </p>
              </div>
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-white/10 text-secondary flex items-center justify-center border border-white/20">
                <UserX size={32} />
              </div>
            </div>
          </div>

          {/* Process Workflow Cards */}
          <div className="mb-12">
            <h2 className="text-xl font-bold font-display text-zinc-900 mb-6">
              How to Request Account Deletion
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {steps.map((step, idx) => (
                <div
                  key={step.num}
                  className="bg-bg-alt rounded-2xl p-6 border border-zinc-150 relative overflow-hidden"
                >
                  <span className="absolute right-4 top-2 text-5xl font-black text-primary/5 font-display select-none">
                    {step.num}
                  </span>
                  <h3 className="font-extrabold font-display text-primary text-base mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Core instructions and buttons */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-12">
            {/* Left box: Send email CTA */}
            <div className="md:col-span-7 bg-white rounded-3xl border border-zinc-150 p-8 shadow-sm space-y-6">
              <h3 className="text-lg font-bold font-display text-zinc-900">
                Step-by-Step Request Details
              </h3>
              <p className="text-sm text-zinc-650 leading-relaxed">
                Please send an email from the address associated with your Sajdah account using the helper parameters below:
              </p>

              <div className="bg-bg-alt p-5 rounded-2xl text-xs space-y-4 font-semibold border border-zinc-150">
                <div className="flex flex-col sm:flex-row sm:justify-between border-b border-zinc-200/50 pb-3 gap-1">
                  <span className="text-zinc-500">Support Email:</span>
                  <span className="text-primary break-all">unitechsloutions@gmail.com</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between border-b border-zinc-200/50 pb-3 gap-1">
                  <span className="text-zinc-500">Subject Line:</span>
                  <span className="text-zinc-900 break-words">Delete My Sajdah Account</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between pb-1 gap-1">
                  <span className="text-zinc-500">Required Content:</span>
                  <span className="text-zinc-900">Account login email address</span>
                </div>
              </div>

              <a
                href={mailtoString}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-primary hover:bg-primary-light text-white font-semibold py-3 px-6 rounded-xl shadow-md transition-all duration-300 hover:scale-[1.01]"
              >
                <Mail size={16} className="text-secondary" />
                <span>Open Email App</span>
              </a>
            </div>

            {/* Right box: processing & info */}
            <div className="md:col-span-5 space-y-6">
              {/* Processing Time */}
              <div className="bg-secondary/5 rounded-3xl p-6 border border-secondary/15 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center">
                    <Calendar size={18} />
                  </div>
                  <h4 className="font-extrabold font-display text-zinc-900 text-sm">
                    Processing Time
                  </h4>
                </div>
                <p className="text-xs text-zinc-650 leading-relaxed font-semibold">
                  We aim to process and verify account deletion requests within <span className="text-primary font-bold">7 business days</span>. You will receive a confirmation once complete.
                </p>
              </div>

              {/* Developer Metadata */}
              <div className="bg-bg-alt rounded-3xl p-6 border border-zinc-150 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-zinc-100 text-zinc-500 flex items-center justify-center">
                    <HelpCircle size={18} />
                  </div>
                  <h4 className="font-extrabold font-display text-zinc-900 text-sm">
                    Application Info
                  </h4>
                </div>
                <div className="text-xs text-zinc-650 space-y-1">
                  <p><strong>Application:</strong> Sajdah</p>
                  <p><strong>Developer:</strong> AM Mobile Apps</p>
                  <p><strong>Support:</strong> unitechsloutions@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* What is Deleted vs what stays */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Deleted Data */}
            <div className="bg-red-50/50 dark:bg-red-950/5 rounded-3xl p-8 border border-red-100 dark:border-red-900/10 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-red-100 dark:bg-red-900/20 text-red-600 flex items-center justify-center">
                  <ShieldAlert size={20} />
                </div>
                <h3 className="font-extrabold font-display text-zinc-900 text-base">
                  Data That Will Be Deleted
                </h3>
              </div>
              <p className="text-xs text-zinc-550 leading-relaxed">
                When your account deletion is verified and processed, the following cloud information is permanently removed from Firebase databases:
              </p>
              <ul className="space-y-2.5 text-xs text-zinc-700">
                {[
                  "User Account details and authentication login profile",
                  "Prayer tracking metrics stored in the Firebase Cloud database",
                  "User profile metadata and synchronized cloud configurations",
                  "Any other account-linked details saved on server storage",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-red-500 font-bold text-sm leading-none">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Offline Data Remaining */}
            <div className="bg-green-50/50 dark:bg-green-950/5 rounded-3xl p-8 border border-green-100 dark:border-green-900/10 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-green-100 dark:bg-green-900/20 text-green-600 flex items-center justify-center">
                  <CheckCircle size={20} />
                </div>
                <h3 className="font-extrabold font-display text-zinc-900 text-base">
                  Data That May Remain
                </h3>
              </div>
              <p className="text-xs text-zinc-555 leading-relaxed">
                Information stored cache-locally on your device is not automatically cleared by our cloud server deletion. This includes:
              </p>
              <ul className="space-y-2.5 text-xs text-zinc-700">
                {[
                  "Offline configurations and calculation settings",
                  "Quran bookmarks and offline reading progress",
                  "Offline Digital Tasbeeh counters and custom Dhikr records",
                  "Other localized device app state and storage entries",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-green-600 font-bold text-sm leading-none">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-[10px] text-zinc-500 pt-2 leading-relaxed">
                * Note: You can clear this offline information at any time by clearing application cache inside device settings or uninstalling the app.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
