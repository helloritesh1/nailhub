"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    quote: "Finally found my perfect nude shade!",
    rating: 5,
  },
  {
    name: "Jessica L.",
    quote: "The AI recommendations are surprisingly accurate",
    rating: 5,
  },
  {
    name: "Priya K.",
    quote: "Saved me so much time and money on wrong colors",
    rating: 5,
  },
  {
    name: "Emily R.",
    quote: "Love how it matches my skin tone perfectly",
    rating: 5,
  },
  {
    name: "Maria G.",
    quote: "Best nail color tool I've ever used!",
    rating: 5,
  },
  {
    name: "Ashley T.",
    quote: "My go-to resource before buying any nail polish",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold mb-4 gradient-text">
            Loved by Nail Enthusiasts
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of happy users who found their perfect colors
          </p>
        </motion.div>

        {/* Testimonial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card border-2 border-border rounded-xl p-6 hover:border-primary hover:shadow-lg transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-primary text-primary"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground mb-4 text-lg leading-relaxed">
                &quot;{testimonial.quote}&quot;
              </p>

              {/* Name */}
              <p className="font-semibold text-muted-foreground">
                – {testimonial.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
