"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import SkinToneStep from "./SkinToneStep";
import OccasionStep from "./OccasionStep";
import ResultsStep from "./ResultsStep";
import { RECOMMENDATIONS } from "@/data/recommendations";

type Step = 1 | 2 | 3;

export default function ColorMatcher() {
  const [step, setStep] = useState<Step>(1);
  const [skinTone, setSkinTone] = useState<string | null>(null);
  const [occasion, setOccasion] = useState<string | null>(null);

  const handleSkinToneSelect = (toneId: string) => {
    setSkinTone(toneId);
  };

  const handleOccasionSelect = (occasionId: string) => {
    setOccasion(occasionId);
  };

  const handleContinueFromSkinTone = () => {
    if (skinTone) {
      setStep(2);
    }
  };

  const handleContinueFromOccasion = () => {
    if (occasion) {
      setStep(3);
    }
  };

  const handleBackToSkinTone = () => {
    setStep(1);
  };

  const handleStartOver = () => {
    setStep(1);
    setSkinTone(null);
    setOccasion(null);
  };

  const getRecommendations = () => {
    if (!skinTone || !occasion) return [];
    return RECOMMENDATIONS[skinTone]?.[occasion] || [];
  };

  return (
    <section id="tool" className="py-16 sm:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold mb-4 gradient-text">
            Let&apos;s Find Your Perfect Shade
          </h2>

          {/* Step Indicator */}
          <div className="flex items-center justify-center gap-3 mt-8">
            {[1, 2, 3].map((num) => (
              <div key={num} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
                    step === num
                      ? "bg-gradient-accent text-white scale-110"
                      : step > num
                      ? "bg-primary text-white"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {num}
                </div>
                {num < 3 && (
                  <div
                    className={`w-12 sm:w-20 h-1 transition-all duration-300 ${
                      step > num ? "bg-primary" : "bg-border"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="min-h-[600px] flex items-start justify-center pt-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <SkinToneStep
                key="step1"
                selectedTone={skinTone}
                onSelect={handleSkinToneSelect}
                onContinue={handleContinueFromSkinTone}
              />
            )}
            {step === 2 && (
              <OccasionStep
                key="step2"
                selectedOccasion={occasion}
                onSelect={handleOccasionSelect}
                onBack={handleBackToSkinTone}
                onContinue={handleContinueFromOccasion}
              />
            )}
            {step === 3 && skinTone && occasion && (
              <ResultsStep
                key="step3"
                skinTone={skinTone}
                occasion={occasion}
                recommendations={getRecommendations()}
                onStartOver={handleStartOver}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
