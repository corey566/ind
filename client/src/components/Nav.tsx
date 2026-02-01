import { useState } from "react";
import { X, Smartphone, Apple } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useConfig } from "@/hooks/use-config";
import { useTracking } from "@/hooks/use-tracking";
import logoImg from "assets/logo_indno1.webp";
import androidLogo from "assets/android-logo-12377_1768549683523.webp";
import appleLogo from "assets/app-store-png-logo-33099_1768549748303.webp";
import desktopBg from "assets/image_1768549871608.webp";
import mobileBg from "assets/image_1768553797558.webp";
import closeBtn from "assets/image_1768553838498.webp";

export default function Nav() {
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const config = useConfig();
  const isMobile = useIsMobile();
  const { trackEvent, device } = useTracking();

  const handleDownloadClick = () => {
    setShowDownloadModal(true);
  };

  const handleAction = () => {
    const eventName = device === "windows" ? "PlayNow_QR_Scan" : "PlayNow_Mobile";
    trackEvent(eventName);
    const url = config.playNow || "https://r2fd.indno1a.com/?agt=R2FD";
    window.location.href = url;
  };

  const handleLinkClick = (url: string | undefined, platform: "android" | "ios") => {
    if (!url) {
      console.error("No URL provided");
      return;
    }

    if (platform === "android") {
      trackEvent("Android_Download");
    } else if (platform === "ios") {
      trackEvent("iOS_Redirect");
    }

    window.open(url, "_blank");
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[100] py-4">
        <div className="container mx-auto px-4 flex flex-col items-center gap-4">
          {/* Logo on Top */}
          <div className="flex items-center gap-3">
            <img
              src={logoImg}
              alt="IND NO1 Logo"
              loading="eager"
              fetchPriority="high"
              className="w-20 h-24 object-contain drop-shadow-[0_0_12px_rgba(250,108,24,0.6)]"
            />
            <span className="font-heading text-2xl font-black text-white tracking-tighter uppercase italic">
              IND <span className="text-primary">NO1</span>
            </span>
          </div>

          {/* Download Buttons Below */}
          <div className="flex flex-row items-center gap-2 w-full max-w-[600px] px-2">
            <button
              onClick={handleDownloadClick}
              className="group relative overflow-hidden bg-gradient-to-r from-primary to-orange-600 px-4 py-4 rounded-xl text-white font-black text-xl shadow-[0_0_30px_rgba(250,108,24,0.4)] transition-all uppercase tracking-tighter hover:scale-105 active:scale-95 flex-1"
            >
              <span className="relative z-10">Download</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
            <button
              onClick={handleAction}
              className="group relative overflow-hidden 
              bg-gradient-to-r from-blue-500 to-blue-700 
              px-4 py-4 rounded-xl 
              text-white font-black text-xl 
              shadow-[0_0_30px_rgba(30,144,255,0.4)] 
              transition-all uppercase tracking-tighter 
              hover:scale-105 active:scale-95 
              flex-1"
            >
              <span className="relative z-10">Play Now</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Download Modal */}
      {showDownloadModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/95"
            onClick={() => setShowDownloadModal(false)}
          />
          <div
            className={`relative w-full bg-cover bg-center ${isMobile ? "max-w-md aspect-[9/14] l" : "max-w-4xl aspect-[16/8.5] "}`}
            style={{
              backgroundImage: `url(${isMobile ? mobileBg : desktopBg})`,
            }}
          >
            <button
              onClick={() => setShowDownloadModal(false)}
              className="absolute top-4 right-4 z-50 hover:scale-110 transition-transform active:scale-95"
            >
              <img
                src={closeBtn}
                className="w-10 h-10 object-contain"
                alt="Close"
              />
            </button>

            {isMobile ? (
              /* Mobile View: Vertical Download Buttons positioned at the bottom */
              <div className="absolute inset-x-0 bottom-12 flex flex-col items-center gap-4 px-8">
                <button
                  onClick={() => handleLinkClick(config.iosDownload, "ios")}
                  className="w-full h-16 bg-gradient-to-b from-[#FFD700] via-[#FDB931] to-[#D4AF37] rounded-2xl flex items-center px-6 gap-3 shadow-[0_4px_0_#B8860B] active:translate-y-1 active:shadow-none transition-all"
                >
                  <div>
                    <img
                      src={appleLogo}
                      className="w-6 h-6 object-contain"
                      alt="iOS"
                    />
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="text-black font-black text-lg leading-none italic uppercase">
                      iPhone Download
                    </span>
                    <span className="text-black/60 text-[8px] font-bold">
                      iOS 12.0+ or higher
                    </span>
                  </div>
                </button>

                <button
                  onClick={() => handleLinkClick(config.androidDownload, "android")}
                  className="w-full h-16 bg-gradient-to-b from-[#FFD700] via-[#FDB931] to-[#D4AF37] rounded-2xl flex items-center px-6 gap-3 shadow-[0_4px_0_#B8860B] active:translate-y-1 active:shadow-none transition-all"
                >
                  <div>
                    <img
                      src={androidLogo}
                      className="w-6 h-6 object-contain"
                      alt="Android"
                    />
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="text-black font-black text-l leading-none italic uppercase">
                      Android Download
                    </span>
                    <span className="text-black/60 text-[8px] font-bold">
                      Android 6.0+ or higher
                    </span>
                  </div>
                </button>
              </div>
            ) : (
              /* Desktop View: QR Codes with Golden Frames */
              <div className="absolute inset-0 flex items-center justify-end pr-12 gap-8">
                {/* Android Frame */}
                <div className="flex flex-col items-center gap-4">
                  <div className="relative p-6 bg-gradient-to-br from-[#1E5631] to-[#0A2F1F] rounded-2xl border-4 border-[#FFD700] shadow-2xl">
                    <img
                      src={config.androidQr}
                      className="w-40 h-40 bg-white p-2 rounded-lg"
                      alt="Android QR"
                    />
                    <p className="text-[#FFD700] font-black text-sm mt-4 text-center uppercase tracking-widest">
                      For Android
                    </p>
                  </div>
                </div>

                {/* iOS Frame */}
                <div className="flex flex-col items-center gap-4">
                  <div className="relative p-6 bg-gradient-to-br from-[#1E5631] to-[#0A2F1F] rounded-2xl border-4 border-[#FFD700] shadow-2xl">
                    <img
                      src={config.iosQr}
                      className="w-40 h-40 bg-white p-2 rounded-lg"
                      alt="iOS QR"
                    />
                    <p className="text-[#FFD700] font-black text-sm mt-4 text-center uppercase tracking-widest">
                      For iOS
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
