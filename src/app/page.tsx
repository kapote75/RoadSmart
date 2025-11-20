'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

export default function SplashScreen() {
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/login')
    }, 2500)

    return () => clearTimeout(timer)
  }, [router])

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#1B2A41] to-[#0F1A2E]">
      <div className="text-center space-y-6 animate-fade-in">
        {/* Logo */}
        <div className="flex items-center justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-[#FF8A00] blur-3xl opacity-30 rounded-full"></div>
            <div className="relative bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/20">
              <svg 
                width="80" 
                height="80" 
                viewBox="0 0 80 80" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="drop-shadow-2xl"
              >
                <path 
                  d="M40 10L60 25V55L40 70L20 55V25L40 10Z" 
                  fill="#FF8A00"
                  className="animate-pulse"
                />
                <path 
                  d="M40 25L50 32V48L40 55L30 48V32L40 25Z" 
                  fill="white"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Brand Name */}
        <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
          RoadSmart
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-2xl text-white/80 font-light">
          Ganha mais. Conduz melhor.
        </p>

        {/* Loading indicator */}
        <div className="flex justify-center pt-8">
          <div className="flex gap-2">
            <div className="w-3 h-3 bg-[#FF8A00] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-3 h-3 bg-[#FF8A00] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-3 h-3 bg-[#FF8A00] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
      </div>
    </div>
  )
}
