'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Scale } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black selection:bg-blue-600 selection:text-white">
      
      {/* 1. Cinematic Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-40"
      >
        <source 
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260315_073750_51473149-4350-4920-ae24-c8214286f323.mp4" 
          type="video/mp4" 
        />
      </video>
      
      {/* 2. Premium Grayscale Overlay (Ensures text readability) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black z-0 pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 flex flex-col items-center text-center mt-20">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center w-full"
        >
          {/* Badge: Switched from generic pill to liquid-glass */}
          <motion.div
            className="mb-8 inline-block"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="liquid-glass px-5 py-2 rounded-full text-xs font-medium tracking-widest uppercase text-white/80">
              Discover Your Perfect University
            </span>
          </motion.div>

          {/* Main Heading: Visual Studio Editorial Typography */}
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-medium text-white mb-6 tracking-tight leading-[1.05]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Transform your <br className="hidden md:block" />
            <span className="hero-title text-white/80">college journey</span>
          </motion.h1>

          {/* Subtitle: Refined SaaS Spacing & Color */}
          <motion.p
            className="text-lg md:text-xl text-white/60 mb-12 max-w-2xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Access data-driven insights on placements, rankings, and student
            outcomes. Compare universities side-by-side to make informed
            decisions about your future.
          </motion.p>

          {/* CTA Buttons: Premium interactions */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link
              href="/discover"
              className="liquid-glass-strong bg-white text-black px-8 py-4 rounded-full text-sm font-medium hover:scale-105 active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
              Explore Universities
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/compare"
              className="liquid-glass px-8 py-4 rounded-full text-sm font-medium text-white hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
            >
              <Scale className="w-4 h-4 text-white/70" />
              Start Comparing
            </Link>
          </motion.div>
        </motion.div>

        {/* Bottom Stats: Restructured into a premium glass panel */}
        <motion.div
          className="mt-24 w-full max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="liquid-glass rounded-3xl p-8 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/10">
            {[
              { value: "2500+", label: "Colleges" },
              { value: "50K+", label: "Students" },
              { value: "1200+", label: "Reviews" },
            ].map((stat, idx) => (
              <div 
                key={idx} 
                className="flex flex-col items-center md:border-r md:border-white/10 last:border-0"
              >
                <div className="text-3xl md:text-4xl font-medium text-white mb-2 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold tracking-widest uppercase text-white/50">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}