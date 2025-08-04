'use client';

import { Card, CardContent } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Quote } from "lucide-react";

interface TestimonialProps {
  quote: string;
  name: string;
  title: string;
  avatar: string;
}

function TestimonialCard({ quote, name, title, avatar }: TestimonialProps) {
  return (
    <Card className="h-full">
      <CardContent className="p-6 flex flex-col h-full">
        <div className="mb-4 text-primary">
          <Quote className="h-6 w-6" />
        </div>
        <p className="text-sm mb-6 flex-1">{quote}</p>
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <img src={avatar} alt={name} />
          </Avatar>
          <div>
            <p className="font-medium text-sm">{name}</p>
            <p className="text-xs text-muted-foreground">{title}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function Testimonials() {
  const testimonials: TestimonialProps[] = [
    {
      quote: "Sydney's consultation helped us completely rethink our approach to user onboarding. Our conversion rates improved by 30% in just two months.",
      name: "Michael Chen",
      title: "Product Manager at TechFlow",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&h=100&auto=format&fit=crop"
    },
    {
      quote: "The insights from our strategy session were invaluable. Sydney has a unique ability to identify UX problems that we hadn't even considered.",
      name: "Priya Sharma",
      title: "UX Director at DesignHub",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&h=100&auto=format&fit=crop"
    },
    {
      quote: "Working with Sydney transformed our product roadmap. Her user-centered approach brought clarity to our vision and execution.",
      name: "David Wilson",
      title: "CEO at StartupX",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&h=100&auto=format&fit=crop"
    }
  ];

  return (
    <div className="py-12">
      <h2 className="text-2xl font-semibold text-center mb-8">What clients say</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <TestimonialCard key={index} {...testimonial} />
        ))}
      </div>
    </div>
  );
}
