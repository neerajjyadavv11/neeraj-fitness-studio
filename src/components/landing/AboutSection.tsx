"use client";

import { motion } from "framer-motion";
import { Target, Brain, Shield, TrendingUp } from "lucide-react";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";

const features = [
  {
    icon: Target,
    title: "Goal-Oriented Training",
    description: "Every program is tailored to your specific fitness goals and timeline.",
  },
  {
    icon: Brain,
    title: "Structured Plans",
    description: "Weekly training splits and calorie targets built around your schedule and lifts.",
  },
  {
    icon: Shield,
    title: "Expert Guidance",
    description: "Certified trainers and nutritionists ensure safe, effective results.",
  },
  {
    icon: TrendingUp,
    title: "Track Progress",
    description: "Real-time analytics and dashboards to monitor your transformation.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="container-custom">
        <SectionHeading
          subtitle="About Us"
          title="Redefining Fitness"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image
                src="/images/gym-interior.png"
                alt="Neeraj Fitness Gym Interior"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-transparent opacity-60" />
            </div>
            {/* Grounded Stats Card */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-right-5 glass-card p-4 sm:p-5 z-10 inline-block">
              <div className="text-2xl font-bold text-[#f59e0b]" style={{ fontFamily: "Outfit, sans-serif" }}>10+</div>
              <div className="text-sm text-[var(--text-secondary)]">Years of Floor Coaching</div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3
              className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-6 leading-tight"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Disciplined Coaching for
              <span className="text-[#f59e0b]"> Peak Performance</span>
            </h3>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-8">
              At Neeraj Fitness, we combine evidence-based strength programming with practical workout 
              and diet logging in Mumbai. Our floor features calibrated barbells, conditioning rigs, 
              and attentive coaches to support steady progress — whether you are starting out or lifting heavy.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3 group"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[var(--bg-glass)] border border-[var(--border-glass)] flex items-center justify-center group-hover:border-[rgba(0,240,255,0.3)] group-hover:shadow-[0_0_15px_rgba(0,240,255,0.15)] transition-all duration-300">
                    <feature.icon className="w-5 h-5 text-[var(--neon-cyan)]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[var(--text-primary)] text-sm mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
