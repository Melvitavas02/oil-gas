"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function FeatureSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-medium mb-6">
            Combining innovation, sustainability and efficiency
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[16/9] w-full overflow-hidden mb-12"
        >
          <Image src="/industrial-innovation.jpg" alt="Innovation" fill className="object-cover" />
        </motion.div>

        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Avencio aims to be a player in the food transition in the field of seafood products. We offer sustainable
            solutions serving the companies of tomorrow.
          </p>
          <Button className="rounded-full px-8 py-6 text-base">Our Engagement</Button>
        </div>
      </div>
    </section>
  )
}
