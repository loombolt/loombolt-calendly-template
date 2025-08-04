'use client';

import { Card, CardContent } from "@/components/ui/card";
import { Clock, CalendarCheck, Video, Repeat } from "lucide-react";

interface FeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureCard({ icon, title, description }: FeatureProps) {
  return (
    <Card className="border-none shadow-none">
      <CardContent className="p-6">
        <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4 text-primary">
          {icon}
        </div>
        <h3 className="font-medium text-lg mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

export function Features() {
  const features: FeatureProps[] = [
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Save Time",
      description: "No more back-and-forth emails. Book meetings in seconds with automatic time zone detection."
    },
    {
      icon: <CalendarCheck className="h-6 w-6" />,
      title: "Flexible Scheduling",
      description: "Choose from available time slots that work for both parties, reducing scheduling conflicts."
    },
    {
      icon: <Video className="h-6 w-6" />,
      title: "Virtual Meetings",
      description: "Connect from anywhere with integrated video conferencing links sent automatically."
    },
    {
      icon: <Repeat className="h-6 w-6" />,
      title: "Automated Reminders",
      description: "Never miss a meeting with timely notifications and calendar integrations."
    }
  ];

  return (
    <div className="py-12">
      <h2 className="text-2xl font-semibold text-center mb-8">Why book a meeting?</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <FeatureCard key={index} {...feature} />
        ))}
      </div>
    </div>
  );
}
