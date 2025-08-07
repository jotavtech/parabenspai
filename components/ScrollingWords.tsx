'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const words = [
  { text: 'Herói', color: 'text-blue-600' },
  { text: 'Companheiro', color: 'text-green-600' },
  { text: 'Exemplo', color: 'text-purple-600' },
  { text: 'Pai', color: 'text-red-600' },
  { text: 'Melhor Amigo', color: 'text-orange-600' }
]

export default function ScrollingWords() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })

  return (
    <div ref={containerRef} className="relative min-h-[400vh] bg-gradient-to-b from-white via-gray-50 to-purple-100">
      {words.map((word, index) => {
        const start = index / words.length
        const end = (index + 1) / words.length
        
        const y = useTransform(
          scrollYProgress,
          [start, end],
          ['100vh', '-100vh']
        )
        
        const opacity = useTransform(
          scrollYProgress,
          [start, start + 0.1, end - 0.1, end],
          [0, 1, 1, 0]
        )

        const scale = useTransform(
          scrollYProgress,
          [start, start + 0.1, end - 0.1, end],
          [0.8, 1, 1, 0.8]
        )

        return (
          <motion.div
            key={word.text}
            className="fixed inset-0 flex items-center justify-center pointer-events-none"
            style={{ y, opacity, scale }}
          >
            <motion.h2 
              className={`text-6xl md:text-8xl lg:text-9xl font-bold font-serif ${word.color} text-center px-4`}
              initial={{ rotateX: -90 }}
              animate={{ rotateX: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {word.text}
            </motion.h2>
          </motion.div>
        )
      })}
      
      {/* Seções de conteúdo para dar espaço ao scroll */}
      {words.map((word, index) => (
        <div key={index} className="h-screen flex items-center justify-center">
          <div className="text-center max-w-4xl mx-auto px-4">
            <div className="text-gray-600 text-lg md:text-xl leading-relaxed">
              {index === 0 && (
                <p>
                  Você sempre foi nosso herói, aquele que enfrentou todos os desafios 
                  com coragem e determinação para proteger e cuidar da nossa família.
                </p>
              )}
              {index === 1 && (
                <p>
                  Mais que um pai, você é nosso companheiro de vida, sempre presente 
                  nos momentos importantes e nos pequenos detalhes do dia a dia.
                </p>
              )}
              {index === 2 && (
                <p>
                  Seu exemplo de integridade, trabalho e amor nos guia todos os dias. 
                  Você nos ensinou os valores mais importantes da vida.
                </p>
              )}
              {index === 3 && (
                <p>
                  Ser pai é muito mais que um título - é ser presente, carinhoso, 
                  protetor e fonte de sabedoria. Você é tudo isso e muito mais.
                </p>
              )}
              {index === 4 && (
                <p>
                  Além de pai, você é nosso melhor amigo, aquele com quem podemos 
                  contar sempre, que nos escuta e nos apoia em todas as situações.
                </p>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}