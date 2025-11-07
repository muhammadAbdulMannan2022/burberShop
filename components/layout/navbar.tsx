"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="container flex items-center justify-between h-16">
        <Link href="/" className="text-2xl font-bold text-primary">
          The Barber
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/services" className="text-sm">
            Services
          </Link>
          <Link href="/barbers" className="text-sm">
            Barbers
          </Link>
          <Link href="/login" className="text-sm">
            Login
          </Link>
          <Link
            href="/booking"
            className="px-4 py-2 bg-primary text-background rounded-lg text-sm font-medium "
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-border">
          <div className="container py-4 flex flex-col gap-4">
            <Link href="/services" className="text-sm hover:text-secondary">
              Services
            </Link>
            <Link href="/barbers" className="text-sm hover:text-secondary">
              Barbers
            </Link>
            <Link href="/login" className="text-sm hover:text-secondary">
              Login
            </Link>
            <Link
              href="/booking"
              className="px-4 py-2 bg-primary text-background rounded-lg text-sm font-medium hover:bg-secondary"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
