import { Phone, Mail, Facebook, Instagram, Linkedin } from "lucide-react";
import logo from "@/assets/RMS LOGO.png";

const Footer = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Logo and About */}
          <div>
            <img src={logo} alt="RMS Glass" className="h-20 mb-4" />
            <p className="text-background/80 text-sm leading-relaxed">
              Fast, professional glass solutions for residential and commercial properties in North Georgia and Metro Atlanta.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-background">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-background/80 hover:text-primary transition-smooth">Home</a>
              </li>
              <li>
                <button onClick={scrollToContact} className="text-background/80 hover:text-primary transition-smooth">
                  Request Estimate
                </button>
              </li>
              <li>
                <a href="tel:+1234567890" className="text-background/80 hover:text-primary transition-smooth">Contact Us</a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-background">Contact</h3>
            <div className="space-y-3">
              <a href="tel:+1234567890" className="flex items-center gap-2 text-background/80 hover:text-primary transition-smooth">
                <Phone className="h-4 w-4" />
                <span>(123) 456-7890</span>
              </a>
              <a href="mailto:info@rmsglass.com" className="flex items-center gap-2 text-background/80 hover:text-primary transition-smooth">
                <Mail className="h-4 w-4" />
                <span>info@rmsglass.com</span>
              </a>
              <div className="flex gap-4 mt-4">
                <a href="#" className="text-background/80 hover:text-primary transition-smooth">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="text-background/80 hover:text-primary transition-smooth">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="text-background/80 hover:text-primary transition-smooth">
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-background/20 text-center text-background/60 text-sm">
          <p>&copy; {new Date().getFullYear()} RMS Glass. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
