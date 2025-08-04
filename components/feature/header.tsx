'use client';

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Calendar, Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
   <header className="fixed top-0 z-50 w-full border-b bg-background/70 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="h-6 w-6 text-primary" />
          <span className="font-semibold text-lg">MeetSydney</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="#about" className="text-sm hover:text-primary transition-colors">
            About
          </Link>
          <Link href="#services" className="text-sm hover:text-primary transition-colors">
            Services
          </Link>
          <Link href="#testimonials" className="text-sm hover:text-primary transition-colors">
            Testimonials
          </Link>
          <Button asChild>
            <a href="#booking">Book a Meeting</a>
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2" 
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden py-4 px-4 border-t absolute w-full bg-background">
          <nav className="flex flex-col space-y-4">
            <Link 
              href="#about" 
              className="text-sm hover:text-primary transition-colors py-2"
              onClick={toggleMenu}
            >
              About
            </Link>
            <Link 
              href="#services" 
              className="text-sm hover:text-primary transition-colors py-2"
              onClick={toggleMenu}
            >
              Services
            </Link>
            <Link 
              href="#testimonials" 
              className="text-sm hover:text-primary transition-colors py-2"
              onClick={toggleMenu}
            >
              Testimonials
            </Link>
            <Button 
              asChild 
              className="w-full"
              onClick={toggleMenu}
            >
              <a href="#booking">Book a Meeting</a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
