import { Instagram, Facebook, Twitter, Linkedin } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Footer = () => {
  const ref = useScrollAnimation<HTMLDivElement>();

  return (
    <footer className="relative pt-24 pb-8 dark-gradient overflow-hidden">
      <span className="absolute top-0 left-0 right-0 text-center font-heading italic watermark-text text-[12vw] md:text-[9vw] font-bold leading-none">
        Get in Touch
      </span>

      <div ref={ref} className="container relative mx-auto px-4 lg:px-8 pt-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex gap-2">
                <a href="#" className="text-muted-foreground hover:text-gold hover:scale-110 transition-all"><Instagram size={18} /></a>
                <a href="#" className="text-muted-foreground hover:text-gold hover:scale-110 transition-all"><Facebook size={18} /></a>
                <a href="#" className="text-muted-foreground hover:text-gold hover:scale-110 transition-all"><Twitter size={18} /></a>
                <a href="#" className="text-muted-foreground hover:text-gold hover:scale-110 transition-all"><Linkedin size={18} /></a>
              </div>
            </div>
            <p className="font-heading text-lg font-bold text-gold tracking-wider">Lawsuit</p>
            <p className="text-sm text-muted-foreground mt-2">Your Trusted Legal Guidance.</p>
          </div>
          <div>
            <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground font-body">
              <li><a href="#about" className="hover:text-gold transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
              <li><a href="#cases" className="hover:text-gold transition-colors">Cases</a></li>
              <li><a href="#faq" className="hover:text-gold transition-colors">FAQs</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm text-muted-foreground font-body">
              <li><a href="#" className="hover:text-gold transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Terms of Service</a></li>
              <li><a href="#testimonials" className="hover:text-gold transition-colors">Testimonials</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm text-muted-foreground font-body">
              <li>contact@lawsuit.com</li>
              <li>+91 98765 43210</li>
              <li>Chennai, Tamil Nadu, India</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border/30 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground font-body">
          <p>© {new Date().getFullYear()} Lawsuit. All rights reserved.</p>
          <p className="hover:text-gold transition-colors">
            Developed by{" "}
            <a
              href="https://techxplorers.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold/80 hover:text-gold "
            >
              Techxplorers Private Limited
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
