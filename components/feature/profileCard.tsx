'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Clock, Calendar as CalendarIcon, MapPin, Video } from 'lucide-react';


export function ProfileCard() {
  return (
    <Card className="w-full max-w-md mx-auto border shadow-sm">
      <CardHeader className="flex flex-row items-center gap-4">
        <Avatar className="h-16 w-16 border-2 border-primary/20">
          <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&h=200&auto=format&fit=crop" alt="Profile" />
        </Avatar>
        <div>
          <CardTitle>Sydney Claire</CardTitle>
          <CardDescription>Product Design Consultant</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm">
          I help companies design better products through user-centered design approaches and strategic thinking.
        </p>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">UX Design</Badge>
          <Badge variant="secondary">Product Strategy</Badge>
          <Badge variant="secondary">User Research</Badge>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-2 border-t pt-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>San Francisco, CA (Remote Available)</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span>30-minute meeting</span>
        </div>
      </CardFooter>
    </Card>
  );
}
