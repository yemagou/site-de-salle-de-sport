"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Dumbbell, Shield } from "lucide-react"
import { useState } from "react"

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Dumbbell className="h-6 w-6 text-primary" />
            <span>FitPro</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/cours" className="text-sm font-medium hover:text-primary transition-colors">
              Cours
            </Link>
            <Link href="/planning" className="text-sm font-medium hover:text-primary transition-colors">
              Planning
            </Link>
            <Link href="/tarifs" className="text-sm font-medium hover:text-primary transition-colors">
              Tarifs
            </Link>
            <Link href="/forum" className="text-sm font-medium hover:text-primary transition-colors">
              Forum
            </Link>
            <Link href="/chat" className="text-sm font-medium hover:text-primary transition-colors">
              Chat
            </Link>
            <Link href="/actualites" className="text-sm font-medium hover:text-primary transition-colors">
              Actualités
            </Link>
            <Link href="/blog" className="text-sm font-medium hover:text-primary transition-colors">
              Blog
            </Link>
            <Link href="/premium" className="text-sm font-medium hover:text-primary transition-colors">
              Premium
            </Link>
            <Link href="/consultation" className="text-sm font-medium hover:text-primary transition-colors">
              Consultation
            </Link>
            <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">
              Contact
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="outline" size="icon" asChild title="Admin Dashboard">
              <Link href="/admin">
                <Shield className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/auth/login">Connexion</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/register">S'inscrire</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-3 border-t border-border">
            <Link
              href="/cours"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Cours
            </Link>
            <Link
              href="/planning"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Planning
            </Link>
            <Link
              href="/tarifs"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Tarifs
            </Link>
            <Link
              href="/forum"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Forum
            </Link>
            <Link
              href="/chat"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Chat
            </Link>
            <Link
              href="/actualites"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Actualités
            </Link>
            <Link
              href="/blog"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Blog
            </Link>
            <Link
              href="/premium"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Premium
            </Link>
            <Link
              href="/consultation"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Consultation
            </Link>
            <Link
              href="/contact"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <Link
              href="/admin"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Admin Dashboard
            </Link>
            <div className="pt-3 space-y-2 border-t border-border">
              <Button variant="ghost" className="w-full" asChild>
                <Link href="/auth/login">Connexion</Link>
              </Button>
              <Button className="w-full" asChild>
                <Link href="/auth/register">S'inscrire</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
