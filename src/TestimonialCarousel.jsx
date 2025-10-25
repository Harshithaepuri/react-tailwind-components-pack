import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Usage:
 * import TestimonialCarousel from "./TestimonialCarousel";
 * <TestimonialCarousel />
 *
 * Tailwind required. Minimal carousel; autoplay + manual dots.
 */

const testimonials = [
  { name: "Aisha K.", role: "Product Manager", text: "This UI saved our launch — the conversion lift was immediate." },
  { name: "Ravi P.", role: "Founder", text: "Clean code, beautiful animations. Excellent component." },
  { name: "Sneha M.", role: "CTO", text: "Well-documented and easy to integrate into our stack." },
];

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="py-16">
      <div className="container mx-auto px-6 lg:px-20">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-2xl font-semibold">What people say</h3>
          <div className="mt-8 relative">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45 }}
                className="bg-white p-8 rounded-2xl shadow-lg"
              >
                <p className="text-gray-700">“{testimonials[index].text}”</p>
                <footer className="mt-4 text-sm text-gray-500">— {testimonials[index].name}, {testimonials[index].role}</footer>
              </motion.blockquote>
            </AnimatePresence>

            <div className="mt-6 flex items-center justify-center gap-3">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Show testimonial ${i+1}`}
                  onClick={() => setIndex(i)}
                  className={`w-3 h-3 rounded-full ${i === index ? "bg-indigo-600" : "bg-gray-300"} transition`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}