import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-home-windows.jpg";
import EstimateForm from "./EstimateForm";

const Hero = () => {
  const [isEstimateFormOpen, setIsEstimateFormOpen] = useState(false);
  const highlights = [
    "Licensed & Insured",
    "Quality Craftsmanship",
    "Lifetime Warranty",
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Beautiful home interior with large windows and natural sunlight"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 lg:pt-20 relative z-10">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 opacity-0 animate-fade-up">
            Trusted by 1,000+ Customers
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight mb-4 opacity-0 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Professional Glass Solutions in North Georgia
          </h1>

          {/* Subheading */}
          <p className="text-xl sm:text-2xl font-semibold text-primary mb-8 opacity-0 animate-fade-up" style={{ animationDelay: "0.15s" }}>
            Residential & Commercial
          </p>

          {/* Description */}
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed opacity-0 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Transform your home with expert glass installation and repair. From energy-efficient windows to elegant shower enclosures, we bring your vision to life.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10 opacity-0 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <Button variant="hero" size="xl" onClick={() => setIsEstimateFormOpen(true)}>
              Get Your Free Quote
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <Link to="/our-work">View Our Work</Link>
            </Button>
          </div>

          {/* Trust Points */}
          <div className="flex flex-wrap gap-6 opacity-0 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            {highlights.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                  <Check className="w-3 h-3 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <EstimateForm open={isEstimateFormOpen} onOpenChange={setIsEstimateFormOpen} />
    </section>
  );
};

export default Hero;
