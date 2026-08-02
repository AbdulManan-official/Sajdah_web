"use client";

import { ReactNode, useRef, useState } from "react";
import { motion } from "framer-motion";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  delay?: number;
}

export default function FeatureCard({
  icon,
  title,
  description,
  delay = 0,
}: FeatureCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isFocused, setIsFocused] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsFocused(true)}
      onMouseLeave={() => setIsFocused(false)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: delay }}
      whileHover={{ y: -6 }}
      className="group relative bg-white dark:bg-zinc-900 border border-zinc-155 dark:border-zinc-800 rounded-3xl p-8 h-full flex flex-col items-start text-left transition-all duration-300 overflow-hidden shadow-sm hover:shadow-xl"
    >
      {/* Spotlight background glow following the cursor */}
      {isFocused && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(350px circle at ${coords.x}px ${coords.y}px, rgba(11, 61, 46, 0.05) 0%, rgba(176, 141, 87, 0.04) 50%, transparent 100%)`,
          }}
        />
      )}

      {/* Hover border glow following the cursor */}
      {isFocused && (
        <div
          className="absolute inset-0 pointer-events-none border border-transparent rounded-3xl transition-opacity duration-300"
          style={{
            backgroundImage: `radial-gradient(150px circle at ${coords.x}px ${coords.y}px, rgba(176, 141, 87, 0.25) 0%, transparent 100%)`,
            backgroundOrigin: "border-box",
            backgroundClip: "border-box",
          }}
        />
      )}

      {/* Subtle decorative Islamic mandala vector background on hover */}
      <div className="absolute -right-6 -bottom-6 w-24 h-24 opacity-5 group-hover:opacity-10 group-hover:scale-110 transition-all duration-500 text-primary dark:text-secondary pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
          <path d="M50 0 L61 35 L96 24 L75 50 L96 76 L61 65 L50 100 L39 65 L4 76 L25 50 L4 24 L39 35 Z" />
        </svg>
      </div>

      {/* Icon Container */}
      <div className="relative inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-zinc-50 dark:bg-zinc-800 text-primary dark:text-secondary group-hover:bg-primary group-hover:text-white transition-all duration-300 mb-6 shadow-sm ring-4 ring-zinc-50/50 dark:ring-zinc-800/20 group-hover:ring-primary/10 flex-shrink-0">
        <span className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
          {icon}
        </span>
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold text-zinc-955 dark:text-zinc-50 font-display mb-3 group-hover:text-primary dark:group-hover:text-secondary transition-colors duration-300">
        {title}
      </h3>
      <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed flex-grow">
        {description}
      </p>
    </motion.div>
  );
}
