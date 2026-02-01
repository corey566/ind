import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";

export type DeviceType = "windows" | "android" | "ios" | "other";

declare global {
  interface Window {
    fbq: any;
    _fbq: any;
  }
}

export const useDeviceDetection = () => {
  const [device, setDevice] = useState<DeviceType>("other");

  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase();
    if (ua.indexOf("win") > -1) setDevice("windows");
    else if (ua.indexOf("android") > -1) setDevice("android");
    else if (ua.indexOf("iphone") > -1 || ua.indexOf("ipad") > -1 || ua.indexOf("ipod") > -1) setDevice("ios");
    else setDevice("other");
  }, []);

  return device;
};

export const useMetaPixel = (pixelId: string) => {
  useEffect(() => {
    if (!pixelId) return;

    // Load Meta Pixel
    (function (f: any, b: any, e: any, v: any, n?: any, t?: any, s?: any) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

    window.fbq("init", pixelId);
    window.fbq("track", "PageView");
  }, [pixelId]);
};

export const useTracking = () => {
  const device = useDeviceDetection();

  const trackEvent = async (eventName: string) => {
    const eventId = uuidv4();
    const eventData = {
      device_type: device,
      event_id: eventId,
    };

    // Browser Tracking (Pixel)
    if (window.fbq) {
      window.fbq("trackCustom", eventName, eventData);
    }

    // Server-Side Tracking (CAPI via Proxy)
    try {
      await fetch("/api/meta-event", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          event_name: eventName,
          event_id: eventId,
          user_data: {
            client_user_agent: navigator.userAgent,
          },
          custom_data: eventData,
        }),
      });
    } catch (error) {
      console.error("CAPI tracking error:", error);
    }
  };

  return { trackEvent, device };
};
