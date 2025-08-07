'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

export default function LetterSection() {
  const [isOpen, setIsOpen] = useState(false)
  const onOpenClick = () => setIsOpen(true)

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-[#060010] via-[#0b0720] to-[#120a2b] flex items-center justify-center px-4 py-24">
      <div className="relative w-full max-w-4xl">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center text-white/90 text-3xl md:text-4xl font-serif font-bold mb-10"
        >
          Clique para abrir a carta
        </motion.h2>

        {/* Envelope */}
        <div className="mx-auto w-full max-w-2xl">
          <div className="relative aspect-[4/3]">
            {/* Base do envelope */}
            <motion.div
              className="absolute inset-0 rounded-xl shadow-2xl"
              style={{ background: 'linear-gradient(135deg,#f6d7b0,#d9a780)' }}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            />

            {/* Aba (flap) */}
            <motion.div
              className="absolute left-0 right-0 top-0 origin-top rounded-t-xl"
              style={{ height: '52%' }}
              animate={{ rotateX: isOpen ? 180 : 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 16 }}
            >
              <div className="h-full w-full rounded-t-xl" style={{ background: 'linear-gradient(180deg,#eecaa1,#cc9a6d)' }} />
            </motion.div>

            {/* Papel da carta (conteúdo) */}
            <motion.div
              className="absolute left-4 right-4 top-3 bottom-3 rounded-lg bg-white overflow-hidden"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: isOpen ? 0 : 20, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.5, delay: isOpen ? 0.15 : 0 }}
            >
              <div className="h-full w-full p-6 md:p-8 overflow-y-auto">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.6 }}>
                  <p className="text-gray-800 leading-7 whitespace-pre-line text-base md:text-lg">
{`Querido Pai,

Feliz Aniversário e Feliz Dia dos Pais! Hoje é um dia mais que especial para celebrar você — não só pelos seus incríveis 40 anos de vida, mas por ser o homem que me ensinou, desde o primeiro dia, a ser tudo de bom que eu sou hoje.

Você foi (e sempre será) meu herói, meu exemplo e meu porto seguro. Cada conselho, cada abraço apertado, cada momento de paciência e sabedoria que você dedicou a mim moldou quem eu sou. Lembro até hoje das lições que você me deu não só com palavras, mas com suas ações: honestidade, força, amor e aquela generosidade que não cabe no peito.

Nestes 40 anos, você colecionou histórias, conquistas e, o mais bonito de tudo, um legado de amor em nossa família. Que esta nova fase da vida lhe traça ainda mais alegrias, saúde e realizações — você merece o mundo e muito além!

Hoje, no Dia dos Pais, quero reforçar: não existe presente maior do que ter você como meu pai. Obrigado por ser meu guia, meu apoio e, claro, meu parceiro de risadas e aventuras. Que a gente comemora muitos e muitos anos juntos!

Com todo carinho
Joao Vitor`}
                  </p>
                </motion.div>
              </div>
            </motion.div>

            {/* Botão de segurar para abrir */}
            {!isOpen && (
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  onClick={onOpenClick}
                  className="relative flex items-center justify-center rounded-full bg-black/40 hover:bg-black/50 transition-colors backdrop-blur text-white select-none"
                  style={{ width: 120, height: 120 }}
                  aria-label="Abrir carta"
                >
                  <span className="text-center text-sm leading-5 px-3">Clique para abrir</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Dica ao abrir */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.9, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.4 }}
              className="mt-8 text-center text-white/80 text-sm"
            >
              Toque fora da carta para rolar a página
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

