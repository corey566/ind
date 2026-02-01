import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

interface AppConfig {
  playNow?: string;
  androidDownload?: string;
  iosDownload?: string;
  androidQr?: string;
  iosQr?: string;
  facebookPixelId?: string;
  facebookAccessToken?: string;
  adjust?: {
    appToken: string;
    environment: string;
  };
}

const ConfigContext = createContext<AppConfig | undefined>(undefined);

// Keep initialization state outside of component to ensure it only runs once
let isPixelInitialized = false;
let isAdjustInitialized = false;

export function ConfigProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<AppConfig | undefined>(undefined);

  useEffect(() => {
    fetch('/config.json')
      .then((res) => res.json())
      .then((data: AppConfig) => {
        setConfig(data);
        
        // Initialize Facebook Pixel once
        if (data.facebookPixelId && data.facebookPixelId !== "-" && !isPixelInitialized) {
          isPixelInitialized = true;
          (function(f: any, b: Document, e: string, v: string, n?: any, t?: any, s?: any) {
            if (f.fbq) return;
            n = f.fbq = function() {
              n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
            };
            if (!f._fbq) f._fbq = n;
            n.push = n;
            n.loaded = !0;
            n.version = '2.0';
            n.queue = [];
            t = b.createElement(e);
            t.async = !0;
            t.src = v;
            s = b.getElementsByTagName(e)[0];
            if (s && s.parentNode) {
              s.parentNode.insertBefore(t, s);
            }
          })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
          
          if (window.fbq) {
            window.fbq('init', data.facebookPixelId);
            window.fbq('track', 'PageView');
          }

          // Define global trackAdjustEvent that uses the initialized fbq
          window.trackAdjustEvent = function (eventName: string) {
            if (window.fbq && eventName) {
              window.fbq('trackCustom', eventName);
            }
          };
        }

        // Initialize Adjust once
        if (data.adjust && data.adjust.appToken !== "-" && !isAdjustInitialized) {
          isAdjustInitialized = true;
          const script = document.createElement('script');
          script.src = 'https://cdn.adjust.com/js/sdk/adjust-latest.min.js';
          script.async = true;
          script.onload = () => {
            if (window.Adjust) {
              window.Adjust.init({
                appToken: data.adjust?.appToken,
                environment: data.adjust?.environment || 'production',
              });
            }
          };
          document.head.appendChild(script);
        }
      })
      .catch((err) => console.error('Failed to load config:', err));
  }, []);

  return (
    <ConfigContext.Provider value={config}>
      {children}
    </ConfigContext.Provider>
  );
}

export function useConfig() {
  const context = useContext(ConfigContext);
  return context || ({} as AppConfig);
}

declare global {
  interface Window {
    fbq: any;
    _fbq: any;
    Adjust: any;
    trackAdjustEvent: (eventName: string) => void;
  }
}
