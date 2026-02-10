"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="px-4 pt-24 md:px-6 lg:px-8" ref={ref}>
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl">
        {/* Background Image */}
        <div className="relative h-[400px] md:h-[480px] lg:h-[520px]">
          <Image
            src="/images/hero-campus.jpg"
            alt="Aerial view of a university campus with a bell tower and red tile roofs"
            fill
            className="object-cover"
            priority
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40" />

          {/* Content */}
          <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
            <h1
              className={`font-serif text-3xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl transition-all duration-700 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
              style={{ textShadow: "0 2px 20px rgba(0,0,0,0.3)" }}
            >
              Your Personalized 360° College Tours
            </h1>
            <p
              className={`mt-4 max-w-lg text-base text-white/85 md:text-lg transition-all duration-700 delay-200 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
              style={{ textShadow: "0 1px 10px rgba(0,0,0,0.3)" }}
            >
              Find your perfect campus, from anywhere.
            </p>
            <a
              href="#start"
              className={`mt-8 inline-flex items-center rounded-full bg-white px-8 py-3 text-sm font-medium text-foreground shadow-lg transition-all duration-300 hover:bg-white/90 hover:shadow-xl hover:scale-105 delay-400 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              Start Your Virtual Tour
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
