"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import servicesData from "@/data/services.json"

export function ServicesSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-sm font-medium tracking-widest text-muted-foreground mb-4 uppercase">Our Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-medium">
              Comprehensive solutions for the modern industrial landscape.
            </h3>
          </div>
          <Link
            href="/services"
            className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors mt-4 md:mt-0"
          >
            View All Services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.slice(0, 3).map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 border border-border hover:border-primary/50 transition-colors bg-card"
            >
              <div className="h-12 w-12 bg-primary/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                <span className="text-xl font-serif font-bold text-primary">{index + 1}</span>
              </div>
              <h4 className="text-xl font-medium mb-3">{service.title}</h4>
              <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
              <Link href="/services" className="inline-flex items-center text-sm font-medium hover:underline">
                Learn more <ArrowRight className="ml-2 h-3 w-3" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
