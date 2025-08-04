'use client';

import Script from 'next/script';
import { Button } from '../ui/button';

// Popup version of Calendly
export function CalendlyPopupButton({ url, text = "Schedule time with me" }: { url: string; text?: string }) {
  return (
    <>
      <Script
        id="calendly-script"
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="afterInteractive"
      />
      <Button
        onClick={() => {
          if ((window as any).Calendly) {
            (window as any).Calendly.initPopupWidget({ url });
          }
        }}
      >
        {text}
      </Button>
    </>
  );
}
