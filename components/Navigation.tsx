"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "glassmorphism shadow-md" : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <span className="text-2xl sm:text-3xl">💅</span>
            <span className="text-xl sm:text-2xl font-heading font-bold gradient-text">
              NailColorHub
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("how-it-works")}
              className="text-foreground hover:text-primary transition-colors"
            >
              How it Works
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-foreground hover:text-primary transition-colors"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("tool")}
              className="px-6 py-2.5 gradient-bg text-white rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Find Your Color
            </button>
          </div>

          {/* Mobile CTA */}
          <div className="md:hidden">
            <button
              onClick={() => scrollToSection("tool")}
              className="px-4 py-2 gradient-bg text-white rounded-full text-sm hover:shadow-lg transition-all duration-300"
            >
              Find Your Color
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
