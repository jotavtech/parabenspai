'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="hero-section relative min-h-screen bg-hero-pattern bg-cover bg-center bg-fixed">
      {/* Overlay escuro para melhor contraste */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      {/* Conteúdo principal */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <div className="text-center text-white">
          <motion.h1 
            className="mb-6 text-4xl md:text-6xl lg:text-7xl font-bold font-serif"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Feliz Dia dos Pais
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl lg:text-2xl font-light max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
          >
            Uma homenagem especial para alguém muito especial
          </motion.p>
          
          <motion.div 
            className="mt-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
          >
            <div className="text-sm md:text-base text-white/80">
              Role para baixo para descobrir mais
            </div>
            <div className="mt-4 animate-bounce">
              <svg 
                className="w-6 h-6 mx-auto text-white" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}