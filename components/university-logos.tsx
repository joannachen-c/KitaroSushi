"use client"

import { useEffect, useRef, useState } from "react"

const universities = [
  { name: "Georgetown", initials: "GU", style: "serif" },
  { name: "Harvard", initials: "H", style: "serif" },
  { name: "Rice", initials: "R", style: "serif" },
  { name: "Purdue", initials: "PU", style: "bold" },
  { name: "Stanford", initials: "S", style: "serif" },
  { name: "UPenn", initials: "UP", style: "serif" },
  { name: "Duke", initials: "D", style: "bold" },
  { name: "MIT", initials: "MIT", style: "mono" },
]

function UniversityBadge({
  name,
  initials,
  style,
}: {
  name: string
  initials: string
  style: string
}) {
  return (
    <div className="flex flex-shrink-0 flex-col items-center gap-2 px-4 md:px-6">
      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-border/50 bg-background md:h-16 md:w-16">
        <span
          className={`text-foreground/70 ${
            style === "mono"
              ? "font-mono text-sm font-bold tracking-wider"
              : style === "bold"
                ? "font-serif text-xl font-bold"
                : "font-serif text-lg font-semibold"
          }`}
        >
          {initials}
        </span>
      </div>
      <span className="text-xs text-foreground/40">{name}</span>
    </div>
  )
}

export function UniversityLogos() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="py-12 md:py-16">
      <p
        className={`mb-8 text-center text-sm font-medium text-foreground/50 transition-all duration-500 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        50+ universities available
      </p>

      {/* Scrolling container */}
      <div className="relative overflow-hidden">
        {/* Fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-background to-transparent" />

        <div className="flex animate-scroll-left">
          {/* Double the items for seamless loop */}
          {[...universities, ...universities].map((uni, i) => (
            <UniversityBadge key={`${uni.name}-${i}`} {...uni} />
          ))}
        </div>
      </div>
    </section>
  )
}
