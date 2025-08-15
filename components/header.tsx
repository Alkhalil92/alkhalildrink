"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "#story", label: "قصتنا" },
    { href: "#for-whom", label: "لمن؟" },
    { href: "#reviews", label: "الآراء" },
    { href: "#faq", label: "الأسئلة" },
    { href: "#contact", label: "تواصل" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-creamy-white/95 shadow-md backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between h-20">
        <Link
          href="#home"
          className={`text-2xl font-bold transition-colors ${isScrolled ? "text-pottery-brown" : "text-white"}`}
        >
          الخليل
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                isScrolled ? "text-stone-700 hover:text-cooling-turquoise" : "text-white/90 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button
            variant="outline"
            className={`transition-colors ${isScrolled ? "border-cooling-turquoise text-cooling-turquoise hover:bg-cooling-turquoise hover:text-white" : "border-white text-white hover:bg-white hover:text-pottery-brown"}`}
          >
            اطلب الآن
          </Button>
        </div>

        {/* Mobile Nav Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`transition-colors ${isScrolled ? "text-pottery-brown" : "text-white"}`}
          >
            {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-creamy-white/95 backdrop-blur-sm pb-4">
          <nav className="flex flex-col items-center gap-4 px-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-stone-700 hover:text-cooling-turquoise w-full text-center py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button className="w-full mt-2 bg-cooling-turquoise hover:bg-cooling-turquoise/90 text-white">
              اطلب الآن
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
