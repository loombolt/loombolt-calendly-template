import { ProfileCard } from "@/components/feature/profileCard";
import { CalendlyEmbed } from "@/components/feature/calendly-embed";
import { Features } from "@/components/feature/features";
import { Header } from "@/components/feature/header";
import { Testimonials } from "@/components/feature/testimonials";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowDown, Calendar, Sparkle } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                Schedule meetings <span className="text-primary">without the back-and-forth</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Book a consultation with Sydney Claire, product design expert, in just a few clicks.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" asChild>
                  <a href="#booking">Book a Meeting</a>
                </Button>
          
              </div>
            </div>
            <div className="order-first lg:order-last">
              <ProfileCard />
            </div>
          </div>
        </section>
        
        {/* Features Section */}
        <section id="services" className="container mx-auto px-4 scroll-mt-20">
          <Features />
        </section>
      
        
        {/* Testimonials Section */}
        <section id="testimonials" className="container mx-auto px-4 scroll-mt-20">
          <Testimonials />
        </section>

        
        {/* Booking Section */}
        <section id="booking" className="py-16 container mx-auto px-4 scroll-mt-20">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-semibold mb-4">Ready to book a meeting?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Select a date and time below and I'll get back to you with a confirmation.
            </p>
          </div>
          
          <div className="w-full mx-auto overflow-visible">
            <CalendlyEmbed 
              url="https://calendly.com/dev-loombolt/30min" 
              styles={{
                width: '100%',
                overflow: 'visible'
              }}
            />
          </div>
        </section>
      </main>
      
      <footer className="w-full py-6 border-t">
        <div className="container mx-auto px-4 flex flex-col items-center justify-center space-y-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            <span className="font-medium">MeetSydney</span>
          </div>
          <p className="text-xs text-center">
            © {new Date().getFullYear()} Sydney Claire. All rights reserved.
          </p>
          <Link href="https://loombolt.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors flex items-center gap-1">
            <Sparkle className="h-4 w-4"/>
            <span>Built with</span>
            <span className="font-medium">Loombolt</span>
          </Link>
        </div>
      </footer>
    </div>
  );
}