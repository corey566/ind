import { Button } from "@/components/ui/button";
import { Smartphone, Download } from "lucide-react";
import { useState } from "react";
import { useConfig } from "@/hooks/use-config";
import { useTracking } from "@/hooks/use-tracking";

export default function DownloadBanner() {
  const config = useConfig();
  const [showModal, setShowModal] = useState(false);
  const { trackEvent, device } = useTracking();

  const handleAction = () => {
    const eventName = device === "windows" ? "PlayNow_QR_Scan" : "PlayNow_Mobile";
    trackEvent(eventName);
    const url = config.playNow || "https://r2fd.indno1a.com/?agt=R2FD";
    window.location.href = url;
  };

  const handleDownloadPlatform = (url: string | undefined, platform: "android" | "ios") => {
    if (!url) return;
    
    if (platform === "android") {
      trackEvent("Android_Download");
    } else if (platform === "ios") {
      trackEvent("iOS_Redirect");
    }
    
    window.open(url, "_blank");
  };

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background with abstract shapes */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10" />
      <div className="absolute -left-20 top-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px]" />
      <div className="absolute -right-20 bottom-0 w-96 h-96 bg-accent/20 rounded-full blur-[100px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="bg-card border border-white/10 rounded-[3rem] p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden">
          {/* Decorative Pattern */}
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

          <div className="max-w-xl relative z-10">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">
              Take the Casino <br />
              <span className="text-primary">In Your Pocket</span>
            </h2>
            <p className="text-white/70 text-lg mb-8">
              Download the official IND NO1 App today and get a <span className="text-accent font-bold">₹5,000 Welcome Bonus</span>. Play your favorite games anytime, anywhere.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-white text-black hover:bg-gray-100 font-bold h-14 px-8 rounded-xl shadow-lg"
                onClick={() => setShowModal(true)}
              >
                <Smartphone className="w-5 h-5 mr-2" /> Download App
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white/20 text-white hover:bg-white/10 font-bold h-14 px-8 rounded-xl"
                onClick={handleAction}
              >
                <Download className="w-5 h-5 mr-2" /> Play Now
              </Button>
            </div>
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <div 
              className="bg-white p-4 rounded-2xl shadow-2xl rotate-3 transition-transform hover:rotate-0 duration-300 cursor-pointer"
              onClick={() => setShowModal(true)}
            >
               <div className="w-48 h-48 bg-white rounded-xl flex items-center justify-center relative overflow-hidden">
                 <img src={config.androidQr} alt="QR Code" className="w-full h-full object-contain" />
               </div>
            </div>
            <p className="text-white/50 text-sm mt-4 font-mono">Scan to Download</p>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80" onClick={() => setShowModal(false)} />
          <div className="relative z-10 w-full max-w-sm bg-[#1a1a1a] p-8 rounded-3xl border border-white/10 text-center">
             <h3 className="text-2xl font-black text-white mb-6 uppercase tracking-tight">Select Platform</h3>
             <div className="grid gap-4">
                <button 
                  onClick={() => handleDownloadPlatform(config.androidDownload, "android")}
                  className="flex items-center justify-center gap-3 bg-gradient-to-r from-primary to-orange-600 p-4 rounded-xl text-white font-bold hover:scale-105 transition-transform w-full"
                >
                  <Smartphone className="w-5 h-5" /> Android Download
                </button>
                <button 
                  onClick={() => handleDownloadPlatform(config.iosDownload, "ios")}
                  className="flex items-center justify-center gap-3 bg-white text-black p-4 rounded-xl font-bold hover:scale-105 transition-transform w-full"
                >
                  <Smartphone className="w-5 h-5" /> iOS Download
                </button>
             </div>
             <button 
               onClick={() => setShowModal(false)}
               className="mt-6 text-white/40 hover:text-white transition-colors uppercase text-xs font-bold tracking-widest"
             >
               Close
             </button>
          </div>
        </div>
      )}
    </section>
  );
}
