"use client"

import { motion } from "framer-motion"

export function ChallengesSection() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-2xl font-bold mb-12">Our Main Challenges</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-background p-10 md:p-14 border border-border"
          >
            <span className="text-6xl md:text-8xl font-serif block mb-8">1</span>
            <p className="text-lg md:text-xl leading-relaxed max-w-md">
              Supporting companies in their transition towards new sustainable practices.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-background p-10 md:p-14 border border-border"
          >
            <span className="text-6xl md:text-8xl font-serif block mb-8">2</span>
            <p className="text-lg md:text-xl leading-relaxed max-w-md">
              Enhancing innovation through our projects, like the Viot fishery and the Viot System material.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
