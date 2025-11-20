'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { MapPin, TrendingUp, DollarSign, ChevronRight, ChevronLeft } from 'lucide-react'

const slides = [
  {
    icon: MapPin,
    title: 'Vê onde está a maior procura da cidade',
    description: 'Zonas quentes em tempo real para maximizar os teus ganhos',
    color: '#FF8A00'
  },
  {
    icon: DollarSign,
    title: 'Controla cada euro que entra e sai',
    description: 'Gestão completa de ganhos e despesas num só lugar',
    color: '#10B981'
  },
  {
    icon: TrendingUp,
    title: 'Trabalha menos, ganha mais',
    description: 'Relatórios inteligentes para otimizar o teu tempo',
    color: '#3B82F6'
  }
]

export default function OnboardingPage() {
  const router = useRouter()
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    } else {
      router.push('/setup')
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1)
    }
  }

  const slide = slides[currentSlide]
  const Icon = slide.icon

  return (
    <div className="flex flex-col items-center justify-between min-h-screen bg-gradient-to-br from-[#1B2A41] to-[#0F1A2E] p-6">
      <div className="flex-1 flex items-center justify-center w-full max-w-md">
        <Card className="w-full border-white/10 bg-white/5 backdrop-blur-sm">
          <CardContent className="p-8 text-center space-y-8">
            {/* Icon */}
            <div className="flex justify-center">
              <div 
                className="p-6 rounded-full"
                style={{ backgroundColor: `${slide.color}20` }}
              >
                <Icon 
                  className="w-16 h-16" 
                  style={{ color: slide.color }}
                />
              </div>
            </div>

            {/* Content */}
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                {slide.title}
              </h2>
              <p className="text-lg text-white/70">
                {slide.description}
              </p>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 pt-4">
              {slides.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 rounded-full transition-all ${
                    index === currentSlide 
                      ? 'w-8 bg-[#FF8A00]' 
                      : 'w-2 bg-white/30'
                  }`}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Navigation */}
      <div className="w-full max-w-md flex justify-between items-center gap-4 pt-6">
        <Button
          variant="ghost"
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="text-white hover:bg-white/10"
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Anterior
        </Button>

        <Button
          onClick={nextSlide}
          className="bg-[#FF8A00] hover:bg-[#E67A00] text-white font-semibold px-8"
        >
          {currentSlide === slides.length - 1 ? 'Começar' : 'Próximo'}
          <ChevronRight className="w-5 h-5 ml-1" />
        </Button>
      </div>
    </div>
  )
}
