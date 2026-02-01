"use client";

import { motion } from "framer-motion";
import { Sparkles, Star, Shield } from "lucide-react";

export default function Hero() {
  const scrollToTool = () => {
    const element = document.getElementById("tool");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-pattern pt-20">
      {/* Floating nail polish bottles */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 text-6xl opacity-20 animate-float"
          style={{ animationDelay: "0s" }}
        >
          💅
        </motion.div>
        <motion.div
          className="absolute top-40 right-20 text-5xl opacity-15 animate-float-slow"
          style={{ animationDelay: "1s" }}
        >
          💄
        </motion.div>
        <motion.div
          className="absolute bottom-32 left-1/4 text-4xl opacity-10 animate-float"
          style={{ animationDelay: "2s" }}
        >
          ✨
        </motion.div>
        <motion.div
          className="absolute top-1/3 right-1/4 text-5xl opacity-20 animate-float-slow"
          style={{ animationDelay: "0.5s" }}
        >
          💅
        </motion.div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold mb-6 gradient-text leading-tight"
          >
            Find Your Perfect
            <br />
            Nail Color in
            <br />
            10 Seconds
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl lg:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            AI-powered recommendations based on your skin tone.
            <br />
            Free forever. No signup required.
          </motion.p>

          {/* CTA Button */}
          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            onClick={scrollToTool}
            className="px-8 sm:px-10 py-4 sm:py-5 gradient-bg text-white text-lg sm:text-xl font-semibold rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300 inline-flex items-center space-x-2 animate-pulse-glow mb-12"
          >
            <span>Start Now - It&apos;s Free</span>
            <span>→</span>
          </motion.button>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 text-sm sm:text-base text-muted-foreground"
          >
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <span>50,000+ colors matched</span>
            </div>
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-primary" />
              <span>4.9/5 rating</span>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-primary" />
              <span>No signup needed</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Gradient overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
}
