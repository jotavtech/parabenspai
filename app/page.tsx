'use client'

import HeroSection from '@/components/HeroSection'
import ScrollingWords from '@/components/ScrollingWords'
import GallerySection from '@/components/GallerySection'
import LetterSection from '@/components/LetterSection'
import FinalSection from '@/components/FinalSection'
import { useEffect, useState } from 'react'

export default function Home() {
  return (
    <main className="relative">
      {/* Seção Hero com background fixo */}
      <HeroSection />
      
      {/* Seção com palavras animadas no scroll */}
      <ScrollingWords />
      
      {/* Seção da galeria de fotos */}
      <GallerySection />
      
      {/* Carta animada */}
      <LetterSection />
      
      {/* Seção final */}
      <FinalSection />
    </main>
  )
}