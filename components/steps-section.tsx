"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"

const steps = [
  {
    id: 1,
    label: "Step 1",
    title: "Book",
    description:
      "Choose a guide who shares your interests and schedule a time that works for you.",
    image: "/images/step-book.jpg",
    imageAlt: "College search interface showing university listings and student guide profiles",
  },
  {
    id: 2,
    label: "Step 2",
    title: "Tour",
    description:
      "Join campus life in immersive 1:1 tour where you ask questions and get candid answers.",
    image: "/images/step-tour.jpg",
    imageAlt: "360 degree virtual tour view of a university campus",
  },
  {
    id: 3,
    label: "Step 3",
    title: "Chat",
    description:
      "Ask anything in real-time and get the inside scoop on everything from student housing to class size.",
    image: "/images/step-chat.jpg",
    imageAlt: "Student on a video call answering questions about campus life",
  },
]

export function StepsSection() {
  const [activeStep, setActiveStep] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="px-4 py-16 md:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div
          className={`mb-12 text-center transition-all duration-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <h2 className="mx-auto max-w-xl text-balance font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            The easiest way to explore colleges from anywhere
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-pretty text-sm text-foreground/60 md:text-base">
            Book a real student guide, experience their campus in 360° and get
            your questions answered in one place.
          </p>
        </div>

        {/* Step Indicators */}
        <div
          className={`mb-10 flex items-center justify-center gap-0 transition-all duration-700 delay-200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <button
                onClick={() => setActiveStep(index)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                  activeStep === index
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                    : "border border-border bg-background text-foreground/60 hover:border-foreground/30 hover:text-foreground"
                }`}
              >
                {step.label}
              </button>
              {index < steps.length - 1 && (
                <div className="mx-2 flex items-center gap-1 md:mx-4">
                  <div
                    className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                      activeStep > index ? "bg-primary" : "bg-border"
                    }`}
                  />
                  <div className="h-px w-8 bg-border md:w-20 lg:w-32" />
                  <div
                    className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                      activeStep > index ? "bg-primary" : "bg-border"
                    }`}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Step Cards */}
        <div
          className={`grid gap-6 md:grid-cols-3 transition-all duration-700 delay-300 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          {steps.map((step, index) => (
            <div
              key={step.id}
              onClick={() => setActiveStep(index)}
              className={`group cursor-pointer rounded-2xl border p-6 transition-all duration-300 ${
                activeStep === index
                  ? "border-primary/20 bg-background shadow-lg shadow-primary/5"
                  : "border-border bg-card hover:border-foreground/10 hover:shadow-md"
              }`}
            >
              <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/60">
                {step.description}
              </p>
              <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src={step.image}
                  alt={step.imageAlt}
                  fill
                  className={`object-cover transition-transform duration-500 ${
                    activeStep === index ? "scale-100" : "scale-[1.02] group-hover:scale-100"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
