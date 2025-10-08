import { useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    turnstile?: {
      render: (element: string | HTMLElement, options: TurnstileOptions) => string;
      getResponse: (widgetId: string) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

interface TurnstileOptions {
  sitekey: string;
  callback?: (token: string) => void;
  'error-callback'?: () => void;
  'expired-callback'?: () => void;
  theme?: 'light' | 'dark' | 'auto';
  size?: 'normal' | 'compact';
  appearance?: 'always' | 'execute' | 'interaction-only';
}

const TURNSTILE_SITE_KEY =
  import.meta.env.VITE_ENV === 'dev'
    ? import.meta.env.VITE_TURNSTILE_LOCALHOST_KEY
    : import.meta.env.VITE_TURNSTILE_SITE_KEY;

export function useTurnstile() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [token, setToken] = useState<string>('');
  const [error, setError] = useState(false);
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string>('');

  // Load Turnstile script
  useEffect(() => {
    if (window.turnstile) {
      setIsLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.src = import.meta.env.VITE_TURNSTILE_SCRIPT;
    script.async = true;
    script.onload = () => setIsLoaded(true);
    script.onerror = () => setError(true);

    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  // Render widget when loaded
  useEffect(() => {
    if (isLoaded && widgetRef.current && window.turnstile && !widgetIdRef.current) {
      try {
        widgetIdRef.current = window.turnstile.render(widgetRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          appearance: 'execute',
          callback: (token: string) => {
            setToken(token);
            setError(false);
          },
          'error-callback': () => {
            setError(true);
            setToken('');
          },
          'expired-callback': () => {
            setToken('');
            execute(); // Auto re-execute on expiry
          },
        });
      } catch (err) {
        console.error('Error cargando Turnstile:', err);
        setError(true);
      }
    }
  }, [isLoaded]);

  const execute = () => {
    if (window.turnstile && widgetIdRef.current) {
      window.turnstile.reset(widgetIdRef.current);
      setToken('');
      setError(false);
    }
  };

  const reset = () => {
    if (window.turnstile && widgetIdRef.current) {
      window.turnstile.reset(widgetIdRef.current);
      setToken('');
      setError(false);
    }
  };

  return {
    widgetRef,
    token,
    error,
    isLoaded,
    execute,
    reset,
  };
}
