"use client";

import { motion } from "framer-motion";
import { SKIN_TONES } from "@/data/skinTones";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface SkinToneStepProps {
  selectedTone: string | null;
  onSelect: (toneId: string) => void;
  onContinue: () => void;
}

export default function SkinToneStep({
  selectedTone,
  onSelect,
  onContinue,
}: SkinToneStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-3xl mx-auto"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-heading font-semibold mb-3 gradient-text">
          What&apos;s your skin tone?
        </h2>
        <p className="text-muted-foreground text-lg">
          Select the closest match
        </p>
      </div>

      {/* Skin Tone Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 mb-10">
        {SKIN_TONES.map((tone, index) => (
          <motion.button
            key={tone.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onSelect(tone.id)}
            className={cn(
              "relative flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105",
              selectedTone === tone.id
                ? "border-primary shadow-lg shadow-primary/20"
                : "border-border hover:border-primary/50"
            )}
          >
            {/* Color Circle */}
            <div
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full mb-3 shadow-md relative"
              style={{ backgroundColor: tone.color }}
            >
              {selectedTone === tone.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute inset-0 flex items-center justify-center bg-primary/20 rounded-full"
                >
                  <Check className="w-8 h-8 text-primary" strokeWidth={3} />
                </motion.div>
              )}
            </div>

            {/* Label */}
            <span className="font-semibold text-sm sm:text-base mb-1">
              {tone.label}
            </span>
            <span className="text-xs text-muted-foreground text-center">
              {tone.description}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Continue Button */}
      <div className="flex justify-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onContinue}
          disabled={!selectedTone}
          className={cn(
            "px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300",
            selectedTone
              ? "gradient-bg text-white hover:shadow-lg"
              : "bg-muted text-muted-foreground cursor-not-allowed"
          )}
        >
          Continue →
        </motion.button>
      </div>
    </motion.div>
  );
}
