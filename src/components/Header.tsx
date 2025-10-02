import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import logo from "@/assets/RMS LOGO.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        isScrolled ? "bg-background shadow-smooth" : "bg-background/95 backdrop-blur"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <img src={logo} alt="RMS Glass" className="h-14" />
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center gap-4">
            <a href="tel:+1234567890" className="hidden sm:flex items-center gap-2 text-foreground hover:text-primary transition-smooth font-medium">
              <Phone className="h-4 w-4" />
              <span>(123) 456-7890</span>
            </a>
            <Button onClick={scrollToContact} size="lg">
              Get Free Estimate
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
