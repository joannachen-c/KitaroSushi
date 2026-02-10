"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm"
          : "bg-background"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-0">
          <span className="text-xl font-bold tracking-tight text-foreground">
            tour
          </span>
          <span className="text-xl font-normal tracking-tight text-foreground">
            able
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="#product"
            className="text-sm text-foreground/70 transition-colors duration-200 hover:text-foreground"
          >
            Product
          </Link>
          <Link
            href="#resources"
            className="text-sm text-foreground/70 transition-colors duration-200 hover:text-foreground"
          >
            Resources
          </Link>
          <Link
            href="#about"
            className="text-sm text-foreground/70 transition-colors duration-200 hover:text-foreground"
          >
            About
          </Link>
          <Link
            href="#signin"
            className="rounded-full border border-foreground/20 px-5 py-2 text-sm font-medium text-foreground transition-all duration-200 hover:border-foreground/40 hover:bg-foreground hover:text-background"
          >
            Sign In
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          <span
            className={`block h-0.5 w-6 bg-foreground transition-all duration-300 ${
              mobileOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-foreground transition-all duration-300 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-foreground transition-all duration-300 ${
              mobileOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden border-t border-border bg-background transition-all duration-300 md:hidden ${
          mobileOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0 border-transparent"
        }`}
      >
        <div className="flex flex-col gap-4 px-6 py-6">
          <Link
            href="#product"
            className="text-sm text-foreground/70 transition-colors hover:text-foreground"
            onClick={() => setMobileOpen(false)}
          >
            Product
          </Link>
          <Link
            href="#resources"
            className="text-sm text-foreground/70 transition-colors hover:text-foreground"
            onClick={() => setMobileOpen(false)}
          >
            Resources
          </Link>
          <Link
            href="#about"
            className="text-sm text-foreground/70 transition-colors hover:text-foreground"
            onClick={() => setMobileOpen(false)}
          >
            About
          </Link>
          <Link
            href="#signin"
            className="w-fit rounded-full border border-foreground/20 px-5 py-2 text-sm font-medium text-foreground transition-all hover:bg-foreground hover:text-background"
            onClick={() => setMobileOpen(false)}
          >
            Sign In
          </Link>
        </div>
      </div>
    </nav>
  )
}
