"use client";

import { motion } from "framer-motion";
import { Heart, Zap, Users } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold mb-4 gradient-text">
              Why NailColorHub?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We believe everyone deserves to find their perfect nail color
              without the guesswork
            </p>
          </motion.div>

          {/* Story */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card border-2 border-border rounded-2xl p-8 sm:p-10 mb-12"
          >
            <p className="text-lg text-foreground/80 leading-relaxed mb-6">
              Ever bought a nail polish online only to find it doesn&apos;t
              match your skin tone? We&apos;ve all been there. That&apos;s why
              we created NailColorHub - to take the guesswork out of finding
              your perfect shade.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Our AI-powered tool analyzes your skin tone and occasion to
              recommend colors that will truly complement you. No more drawer
              full of unused polishes. Just perfect matches, every time.
            </p>
          </motion.div>

          {/* Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center p-6"
            >
              <div className="w-16 h-16 rounded-full bg-primary-light flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Made with Love</h3>
              <p className="text-muted-foreground">
                Created by nail enthusiasts for nail enthusiasts
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center p-6"
            >
              <div className="w-16 h-16 rounded-full bg-primary-light flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Always Free</h3>
              <p className="text-muted-foreground">
                No subscriptions, no hidden fees. Just free recommendations
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-center p-6"
            >
              <div className="w-16 h-16 rounded-full bg-primary-light flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                Community Driven
              </h3>
              <p className="text-muted-foreground">
                Powered by feedback from thousands of users like you
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
