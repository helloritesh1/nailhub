"use client";

import { motion } from "framer-motion";
import { COLORS } from "@/data/colors";
import { PRODUCTS } from "@/data/products";
import { SKIN_TONES } from "@/data/skinTones";
import { OCCASIONS } from "@/data/occasions";
import { Star, ExternalLink, Share2, Download, RotateCcw } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

interface ResultsStepProps {
  skinTone: string;
  occasion: string;
  recommendations: string[];
  onStartOver: () => void;
}

export default function ResultsStep({
  skinTone,
  occasion,
  recommendations,
  onStartOver,
}: ResultsStepProps) {
  const [confetti, setConfetti] = useState(false);
  const skinToneData = SKIN_TONES.find((t) => t.id === skinTone);
  const occasionData = OCCASIONS.find((o) => o.id === occasion);

  useEffect(() => {
    setConfetti(true);
    const timer = setTimeout(() => setConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "My Perfect Nail Colors",
        text: `Check out my perfect nail color recommendations from NailColorHub!`,
        url: window.location.href,
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-6xl mx-auto"
    >
      {/* Confetti effect */}
      {confetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              initial={{
                x: Math.random() * window.innerWidth,
                y: -20,
                rotate: 0,
              }}
              animate={{
                y: window.innerHeight + 20,
                rotate: 360,
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                ease: "easeIn",
              }}
              className="absolute text-2xl"
            >
              {["💅", "✨", "💖", "🎉"][Math.floor(Math.random() * 4)]}
            </motion.div>
          ))}
        </div>
      )}

      {/* Header */}
      <div className="text-center mb-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold mb-3 gradient-text"
        >
          Your Perfect Colors ✨
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-muted-foreground"
        >
          Based on your {skinToneData?.label.toLowerCase()} skin tone for{" "}
          {occasionData?.label.toLowerCase()} occasions
        </motion.p>
      </div>

      {/* Color Recommendations */}
      <div className="space-y-8 mb-10">
        {recommendations.map((colorId, index) => {
          const color = COLORS[colorId];
          const products = PRODUCTS[colorId] || [];

          return (
            <motion.div
              key={colorId}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="bg-card border-2 border-border rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {/* Pick Number */}
              <div className="flex items-start gap-6 mb-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-accent flex items-center justify-center text-white font-bold text-xl">
                    #{index + 1}
                  </div>
                </div>

                <div className="flex-1">
                  {/* Color Circle and Name */}
                  <div className="flex items-center gap-4 mb-3">
                    <div
                      className="w-16 h-16 rounded-full shadow-md border-2 border-white"
                      style={{ backgroundColor: color.hex }}
                    />
                    <div>
                      <h3 className="text-2xl font-heading font-semibold">
                        {color.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {color.hex}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground mb-6">
                    {color.description}
                  </p>

                  {/* Shop This Color */}
                  <div className="space-y-4">
                    <h4 className="font-semibold text-lg mb-3">
                      SHOP THIS COLOR:
                    </h4>

                    {products.map((product) => (
                      <motion.div
                        key={product.id}
                        whileHover={{ y: -4 }}
                        className="bg-muted/30 rounded-xl p-4 border border-border hover:border-primary/50 hover:shadow-md transition-all duration-300"
                      >
                        <div className="flex items-center gap-4">
                          {/* Product Image */}
                          <div className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden bg-white">
                            <Image
                              src={product.image}
                              alt={product.name}
                              width={80}
                              height={80}
                              className="object-cover w-full h-full"
                            />
                          </div>

                          {/* Product Info */}
                          <div className="flex-1 min-w-0">
                            <h5 className="font-semibold text-sm sm:text-base mb-1 truncate">
                              {product.name}
                            </h5>
                            <div className="flex items-center gap-3 text-sm mb-2">
                              <span className="font-bold text-primary">
                                {product.price}
                              </span>
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 fill-primary text-primary" />
                                <span className="font-medium">
                                  {product.rating}
                                </span>
                                <span className="text-muted-foreground">
                                  ({product.reviews.toLocaleString()})
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Buy Button */}
                          <a
                            href={product.amazonUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-shrink-0 px-4 sm:px-6 py-2.5 gradient-bg text-white rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center gap-2 text-sm sm:text-base"
                          >
                            <span className="hidden sm:inline">Buy on Amazon</span>
                            <span className="sm:hidden">Buy</span>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex flex-wrap items-center justify-center gap-4"
      >
        <button
          onClick={onStartOver}
          className="flex items-center gap-2 px-6 py-3 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300"
        >
          <RotateCcw className="w-5 h-5" />
          <span className="font-semibold">Start Over</span>
        </button>

        <button
          onClick={handleShare}
          className="flex items-center gap-2 px-6 py-3 rounded-full border-2 border-border hover:border-primary hover:text-primary transition-all duration-300"
        >
          <Share2 className="w-5 h-5" />
          <span className="font-semibold">Share Results</span>
        </button>

        <button className="flex items-center gap-2 px-6 py-3 rounded-full border-2 border-border hover:border-primary hover:text-primary transition-all duration-300">
          <Download className="w-5 h-5" />
          <span className="font-semibold">Save as Image</span>
        </button>
      </motion.div>
    </motion.div>
  );
}
