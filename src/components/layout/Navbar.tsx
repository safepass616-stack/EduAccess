'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, BookOpen } from 'lucide-react'

const navLinks = [
  { href: '/funding', label: 'Funding' },
  { href: '/learn', label: 'Learn' },
  { href: '/careers', label: 'Careers' },
  { href: '/community', label: 'Community' },
  { href: '/resources', label: 'Resources' },
  { href: '/about', label: 'About' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-[#0B1F3A]/97 backdrop-blur-xl border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[68px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-[10px] bg-gradient-to-br from-[#00A86B] to-[#00C97F] flex items-center justify-center">
              <span className="font-sora font-extrabold text-base text-white">EA</span>
            </div>
            <span className="font-sora font-bold text-base text-white tracking-tight">
              EduAccess<span className="text-[#00C97F]">NPO</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-white/70 text-sm font-normal hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="border border-white/25 text-white px-[18px] py-2 rounded-lg text-sm font-medium hover:border-white/50 hover:bg-white/5 transition-all"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="bg-[#00A86B] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-[#00C97F] hover:-translate-y-px transition-all"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0B1F3A] border-t border-white/[0.06] px-4 py-4">
          <ul className="flex flex-col gap-1 mb-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-2.5 text-white/70 text-sm hover:text-white transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2">
            <Link href="/login" className="text-center border border-white/25 text-white py-2.5 rounded-lg text-sm font-medium">
              Sign In
            </Link>
            <Link href="/register" className="text-center bg-[#00A86B] text-white py-2.5 rounded-lg text-sm font-semibold">
              Get Started Free
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
