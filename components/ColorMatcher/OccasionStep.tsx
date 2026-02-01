"use client";

import { motion } from "framer-motion";
import { OCCASIONS } from "@/data/occasions";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface OccasionStepProps {
  selectedOccasion: string | null;
  onSelect: (occasionId: string) => void;
  onBack: () => void;
  onContinue: () => void;
}

export default function OccasionStep({
  selectedOccasion,
  onSelect,
  onBack,
  onContinue,
}: OccasionStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-heading font-semibold mb-3 gradient-text">
          What&apos;s the occasion?
        </h2>
        <p className="text-muted-foreground text-lg">
          Choose your perfect setting
        </p>
      </div>

      {/* Occasion Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10">
        {OCCASIONS.map((occasion, index) => (
          <motion.button
            key={occasion.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onSelect(occasion.id)}
            className={cn(
              "relative p-6 rounded-xl border-2 transition-all duration-300 hover:scale-105 hover:shadow-lg",
              selectedOccasion === occasion.id
                ? "border-primary bg-primary-light shadow-lg shadow-primary/20"
                : "border-border bg-card hover:border-primary/50"
            )}
          >
            {/* Emoji */}
            <div className="text-5xl mb-3">{occasion.emoji}</div>

            {/* Label */}
            <h3 className="font-semibold text-xl mb-2">{occasion.label}</h3>

            {/* Description */}
            <p className="text-sm text-muted-foreground">
              {occasion.description}
            </p>

            {/* Selection indicator */}
            {selectedOccasion === occasion.id && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-4 right-4 w-6 h-6 rounded-full bg-primary flex items-center justify-center"
              >
                <span className="text-white text-sm">✓</span>
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="flex items-center space-x-2 px-6 py-3 rounded-full border-2 border-border hover:border-primary transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-semibold">Back</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onContinue}
          disabled={!selectedOccasion}
          className={cn(
            "px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300",
            selectedOccasion
              ? "gradient-bg text-white hover:shadow-lg"
              : "bg-muted text-muted-foreground cursor-not-allowed"
          )}
        >
          Find My Colors →
        </motion.button>
      </div>
    </motion.div>
  );
}
