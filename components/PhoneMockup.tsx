"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface PhoneMockupProps {
  src: string;
  alt: string;
  className?: string;
  glowColor?: "primary" | "secondary" | "none";
  delay?: number;
}

export default function PhoneMockup({
  src,
  alt,
  className = "",
  glowColor = "none",
  delay = 0,
}: PhoneMockupProps) {
  // Glow style based on prop
  const glowClass =
    glowColor === "primary"
      ? "after:content-[''] after:absolute after:-inset-4 after:-z-10 after:bg-primary/20 after:blur-2xl after:rounded-[24px]"
      : glowColor === "secondary"
      ? "after:content-[''] after:absolute after:-inset-4 after:-z-10 after:bg-secondary/25 after:blur-2xl after:rounded-[24px]"
      : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, scale: 1.02 }}
      className={`relative mx-auto w-full aspect-[3/2] rounded-[24px] shadow-2xl border border-zinc-100 dark:border-zinc-800 bg-white overflow-hidden ${glowClass} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 500px"
        priority={src.includes("11.png") || src.includes("22.png")}
        className="object-cover rounded-[24px] transition-transform duration-500 hover:scale-105"
      />
    </motion.div>
  );
}
