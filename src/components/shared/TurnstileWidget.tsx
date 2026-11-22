import React, { useEffect, useRef } from 'react';
import { TURNSTILE_SITEKEY } from '../../constants/assets';

interface TurnstileWidgetProps {
  onVerify: (token: string) => void;
  onExpire?: () => void;
  theme?: 'light' | 'dark';
  className?: string;
}

/**
 * Standardisierte, React-StrictMode-sichere Cloudflare Turnstile Komponente.
 * Leert den Container vor dem Rendern und entfernt das Widget sauber beim Unmount.
 */
export const TurnstileWidget: React.FC<TurnstileWidgetProps> = ({
  onVerify,
  onExpire,
  theme = 'light',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const onVerifyRef = useRef(onVerify);
  const onExpireRef = useRef(onExpire);

  onVerifyRef.current = onVerify;
  onExpireRef.current = onExpire;

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    const renderWidget = () => {
      const w = window as unknown as {
        turnstile?: {
          render: (
            el: HTMLElement,
            opts: Record<string, unknown>
          ) => string;
          remove: (id: string) => void;
        };
      };

      if (containerRef.current && w.turnstile && !widgetIdRef.current) {
        try {
          containerRef.current.innerHTML = '';
          widgetIdRef.current = w.turnstile.render(containerRef.current, {
            sitekey: TURNSTILE_SITEKEY,
            callback: (token: string) => {
              onVerifyRef.current(token);
            },
            'expired-callback': () => {
              if (onExpireRef.current) onExpireRef.current();
            },
            theme,
          });
          if (interval) {
            clearInterval(interval);
            interval = null;
          }
        } catch {
          // Wait for next poll cycle if Turnstile script is still initializing
        }
      }
    };

    renderWidget();

    if (!widgetIdRef.current) {
      interval = setInterval(() => {
        renderWidget();
      }, 150);
    }

    return () => {
      if (interval) clearInterval(interval);
      const w = window as unknown as {
        turnstile?: { remove: (id: string) => void };
      };
      if (widgetIdRef.current && w.turnstile) {
        try {
          w.turnstile.remove(widgetIdRef.current);
        } catch {
          // ignore cleanup error
        }
        widgetIdRef.current = null;
      }
    };
  }, [theme]);

  return (
    <div className={className}>
      <div
        ref={containerRef}
        className="cf-turnstile min-h-[65px]"
        data-sitekey={TURNSTILE_SITEKEY}
      />
    </div>
  );
};
