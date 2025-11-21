"use client"

import { motion } from "framer-motion"

interface PageHeaderProps {
  title: string
  description?: string
  image?: string
}

export function PageHeader({ title, description, image = "/placeholder.svg?key=8j0cy" }: PageHeaderProps) {
  return (
    <section className="relative h-[50vh] min-h-[400px] w-full overflow-hidden flex items-center justify-center bg-black">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-60"
        style={{
          backgroundImage: `url('${image}')`,
        }}
      />
      <div className="absolute inset-0 bg-black/40 z-0" />

      <div className="container relative z-10 px-4 md:px-6 text-center text-white">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-serif font-bold mb-4"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto"
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  )
}
