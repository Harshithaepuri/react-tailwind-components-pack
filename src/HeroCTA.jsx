import React from "react";
import { motion } from "framer-motion";

/**
 * Usage:
 * import HeroCTA from "./HeroCTA";
 * <HeroCTA />
 *
 * This component uses Tailwind CSS classes. Ensure Tailwind is configured in your project.
 */

export default function HeroCTA() {
  return (
    <section className="min-h-screen flex items-center bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6 lg:px-20 flex flex-col-reverse lg:flex-row items-center gap-12">
        <div className="w-full lg:w-1/2">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight"
          >
            Build beautiful interfaces — <span className="text-indigo-600">fast</span>.
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-6 text-lg text-gray-600 max-w-xl"
          >
            High-converting hero with subtle motion, gradient accent and CTA. Perfect for landing pages,
            SaaS, agencies and product showcases.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.28 }}
            className="mt-8 flex gap-4 flex-wrap"
          >
            <a 
              href="#buy" 
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-indigo-600 text-white font-semibold shadow-lg hover:shadow-2xl transform hover:-translate-y-0.5 transition"
            >
              Get this component
            </a>
            <a 
              href="#demo" 
              className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition"
            >
              Live demo
            </a>
          </motion.div>

          <motion.div 
            initial={{ scale: 0.98, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            transition={{ delay: 0.4 }}
            className="mt-6 text-sm text-gray-500"
          >
            <strong className="text-gray-800">Includes:</strong> responsive layout, framer-motion
            entry animations, fully Tailwind-friendly markup.
          </motion.div>
        </div>

        <div className="w-full lg:w-1/2">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            transition={{ duration: 0.6, delay: 0.08 }}
            className="w-full rounded-2xl overflow-hidden shadow-2xl bg-white"
          >
            <div className="p-8 sm:p-12">
              <div className="bg-gradient-to-tr from-indigo-100 via-white to-white rounded-xl p-6">
                <div className="h-44 sm:h-56 bg-[url('https://images.unsplash.com/photo-1542744095-291d1f67b221?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}