'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function FinalSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center">
      <div className="text-center max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-bold font-serif text-gray-800 mb-8">
            Obrigado, Pai!
          </h2>
          
          <div className="text-lg md:text-xl text-gray-700 leading-relaxed space-y-6">
            <motion.p
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Por todos os sacrifícios que você fez por nós, 
              por todo o amor incondicional que sempre nos deu.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Por ser nosso porto seguro, nossa fonte de força 
              e nosso maior exemplo de pessoa.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="text-2xl md:text-3xl font-semibold text-orange-600"
            >
              Você é único e especial!
            </motion.p>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            viewport={{ once: true }}
            className="mt-12"
          >
            <div className="text-6xl md:text-8xl">❤️</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            viewport={{ once: true }}
            className="mt-8 text-sm md:text-base text-gray-600"
          >
            Feliz Dia dos Pais e Feliz Aniversário!
          </motion.div>
        </motion.div>
      </div>
      
      {/* Elementos decorativos */}
      <div className="absolute top-10 left-10 text-yellow-400 opacity-20">
        <div className="text-4xl">⭐</div>
      </div>
      <div className="absolute bottom-10 right-10 text-yellow-400 opacity-20">
        <div className="text-4xl">⭐</div>
      </div>
      <div className="absolute top-20 right-20 text-yellow-400 opacity-20">
        <div className="text-3xl">✨</div>
      </div>
      <div className="absolute bottom-20 left-20 text-yellow-400 opacity-20">
        <div className="text-3xl">✨</div>
      </div>
    </section>
  )
}