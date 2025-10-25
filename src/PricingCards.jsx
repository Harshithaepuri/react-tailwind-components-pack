import React from "react";
import { motion } from "framer-motion";

/**
 * Usage:
 * import PricingCards from "./PricingCards";
 * <PricingCards />
 *
 * Tailwind required. Cards are responsive and use simple Framer Motion hover interactions.
 */

const tiers = [
  { name: "Starter", price: "$9", features: ["1 project", "Basic support", "Community access"] },
  { name: "Pro", price: "$29", features: ["Unlimited projects", "Priority support", "Analytics"] , featured: true},
  { name: "Enterprise", price: "Contact", features: ["Custom solutions", "SLA", "Dedicated CSM"] },
];

export default function PricingCards() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-20">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold">Pricing that grows with you</h2>
          <p className="mt-4 text-gray-600">Simple plans, no surprise billing. Upgrade or cancel anytime.</p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {tiers.map((t) => (
            <motion.div 
              whileHover={{ y: -8, scale: 1.02 }} 
              key={t.name} 
              className={`rounded-2xl p-8 shadow-lg border ${t.featured ? "border-indigo-100 bg-white" : "bg-white"} transition`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold">{t.name}</h3>
                  <p className="mt-1 text-3xl font-bold">{t.price}</p>
                </div>
                {t.featured && <div className="text-sm font-medium px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full">Popular</div>}
              </div>

              <ul className="mt-6 space-y-3 text-gray-600">
                {t.features.map((f) => <li key={f}>• {f}</li>)}
              </ul>

              <button className={`mt-6 w-full py-3 rounded-lg font-semibold ${t.featured ? "bg-indigo-600 text-white" : "border border-gray-200"}`}>
                Choose {t.name}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}