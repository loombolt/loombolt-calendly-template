'use client';

import { useEffect, useRef } from 'react';
import Script from 'next/script';

interface CalendlyEmbedProps {
  url: string;
  styles?: React.CSSProperties;
}

export function CalendlyEmbed({ url, styles = {} }: CalendlyEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  // Re-initialize the widget when the URL changes.
  useEffect(() => {
    // The script is already loaded, so we can use window.Calendly directly.
    if (!(window as any).Calendly) {
      return;
    }

    const parentElement = document.getElementById('calendly-inline-widget');
    if (parentElement) {
      // Clear the container to remove the old widget
      parentElement.innerHTML = '';
      (window as any).Calendly.initInlineWidget({
        url: url,
        parentElement: parentElement,
        prefill: {},
        utm: {}
      });
    }
  }, [url]);

  return (
    <>
      <Script
        id="calendly-script"
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="afterInteractive"
        onLoad={() => {
          if ((window as any).Calendly) {
            (window as any).Calendly.initInlineWidget({
              url: url,
              parentElement: document.getElementById('calendly-inline-widget'),
              prefill: {},
              utm: {}
            });
          }
        }}
      />
      <div 
        id="calendly-inline-widget"
        ref={containerRef}
        style={{
          minWidth: '320px',
          height: `700px`,
          ...styles
        }}
      />
    </>
  );
}

