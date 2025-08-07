import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Feliz Dia dos Pais - Um Tributo Especial',
  description: 'Uma homenagem especial para o melhor pai do mundo',
  keywords: 'dia dos pais, pai, família, amor, homenagem',
  authors: [{ name: 'João Vitor' }],
  openGraph: {
    title: 'Feliz Dia dos Pais - Um Tributo Especial',
    description: 'Uma homenagem especial para o melhor pai do mundo',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}