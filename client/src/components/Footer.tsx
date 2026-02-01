import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import logoImg from "assets/logo_indno1.webp";

export default function Footer() {
  return (
    <footer className="bg-black py-16 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src={logoImg} 
                alt="IND NO1 Logo" 
                className="w-12 h-12 object-contain"
              />
              <span className="font-heading text-3xl font-bold text-white">IND <span className="text-primary">NO1</span></span>
            </div>
            <p className="text-white/50 max-w-sm mb-6">
              Welcome to IND NO1, the ultimate destination for online gaming, sports betting, and live casino entertainment in India. Certified fair and secure.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-primary hover:text-white transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">VIP Program</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Affiliate</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Support</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Responsible Gaming</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm">
          <p>© 2026 IND NO1 Gaming. All rights reserved.</p>
          <div className="flex gap-4">
             <div className="h-6 w-10 bg-white/10 rounded"></div>
             <div className="h-6 w-10 bg-white/10 rounded"></div>
             <div className="h-6 w-10 bg-white/10 rounded"></div>
          </div>
        </div>
      </div>
    </footer>
  );
}
