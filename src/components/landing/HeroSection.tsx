"use client";

import { motion } from "framer-motion";
import { ArrowRight, Zap, Users, Trophy, Clock } from "lucide-react";
import NeonButton from "@/components/ui/NeonButton";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const stats = [
  { icon: Users, value: 500, suffix: "+", label: "Active Members" },
  { icon: Trophy, value: 50, suffix: "+", label: "Expert Trainers" },
  { icon: Clock, value: 10, suffix: "+", label: "Years Experience" },
  { icon: Zap, value: 1000, suffix: "+", label: "Transformations" },
];

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Layers */}
      <div className="absolute inset-0 bg-[var(--gradient-hero)]" />
      <div className="absolute inset-0 bg-grid-pattern opacity-60" />

      {/* Content */}
      <div className="container-custom relative z-10 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[var(--bg-glass)] border border-[var(--border-glass)] mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--neon-green)]" />
            <span className="text-sm font-medium text-[var(--text-secondary)]">
              Mumbai Strength &amp; Conditioning Studio
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            <span className="text-[var(--text-primary)]">Transform Your </span>
            <br />
            <span className="text-[#f59e0b]">Body &amp; Mind</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Structured weekly workout splits, practical nutrition guidance, and certified
            floor coaching in Mumbai — built for consistent long-term progress.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <NeonButton size="lg" href="#plans">
              Start Your Journey
              <ArrowRight className="w-5 h-5" />
            </NeonButton>
            <NeonButton variant="secondary" size="lg" href="#about">
              Explore More
            </NeonButton>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="glass-card p-6 sm:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="w-5 h-5 text-[var(--neon-cyan)] mx-auto mb-2" />
                <div className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]" style={{ fontFamily: "Outfit, sans-serif" }}>
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs text-[var(--text-muted)] mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--bg-primary)] to-transparent" />
    </section>
  );
}
