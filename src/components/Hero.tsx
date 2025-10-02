import { Button } from "@/components/ui/button";
import { Phone, Mail } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center text-white">
        <h1 className="mb-6 text-white drop-shadow-lg">
          Fast, Professional Glass Solutions in North Georgia
        </h1>
        <p className="mb-8 text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-medium">
          Window Repair • Shower Enclosures • Custom Mirrors & More
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button 
            variant="hero" 
            size="xl"
            onClick={scrollToContact}
          >
            Request a Free Estimate
          </Button>
          <Button 
            variant="cta" 
            size="xl"
            asChild
          >
            <a href="tel:+1234567890">
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </a>
          </Button>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center text-white/90">
          <a href="tel:+1234567890" className="flex items-center gap-2 hover:text-primary transition-smooth">
            <Phone className="h-5 w-5" />
            <span className="text-lg font-medium">(123) 456-7890</span>
          </a>
          <a href="mailto:info@rmsglass.com" className="flex items-center gap-2 hover:text-primary transition-smooth">
            <Mail className="h-5 w-5" />
            <span className="text-lg font-medium">info@rmsglass.com</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
