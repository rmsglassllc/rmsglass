import { useState, useEffect, useCallback } from "react";
import { Sparkles, Shield, Droplets, Wrench, ChevronLeft, ChevronRight, X } from "lucide-react";
import showerImage from "@/assets/showers 5.JPEG";
import shower1 from "@/assets/showers 1.JPEG";
import shower2 from "@/assets/showers 2.JPEG";
import shower3 from "@/assets/Showers 3.JPEG";
import shower4 from "@/assets/showers 4.JPEG";
import shower6 from "@/assets/showers 6.JPEG";
import shower7 from "@/assets/showers 7.JPEG";
import shower8 from "@/assets/showers 8.JPEG";
import shower9 from "@/assets/showers 9.JPEG";
import shower10 from "@/assets/showers 10.JPEG";
import shower11 from "@/assets/showers 11.JPEG";
import shower12 from "@/assets/showers 12.JPEG";
import shower13 from "@/assets/showers 13.JPEG";
import shower14 from "@/assets/showers 14.JPEG";
import shower15 from "@/assets/showers 15.JPEG";
import shower16 from "@/assets/showers 16.JPEG";
import shower17 from "@/assets/showers 17.JPEG";
import shower18 from "@/assets/showers 18.JPEG";
import shower19 from "@/assets/showers 19.JPEG";
import shower20 from "@/assets/showers 20.JPEG";
import shower21 from "@/assets/showers 21.JPEG";
import shower22 from "@/assets/showers 22.JPEG";
import shower23 from "@/assets/showers 23.JPEG";
import shower24 from "@/assets/showers 24.jpg";
import shower25 from "@/assets/showers 25.jpg";
import shower26 from "@/assets/showers 26.jpg";
import shower27 from "@/assets/showers 27.jpg";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";

const ShowersSection = () => {
  const [isImageOpen, setIsImageOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  // Put current image (shower5) first, then all others
  const showerImages = [showerImage, shower1, shower2, shower3, shower4, shower6, shower7, shower8, shower9, shower10, shower11, shower12, shower13, shower14, shower15, shower16, shower17, shower18, shower19, shower20, shower21, shower22, shower23, shower24, shower25, shower26, shower27];

  const navigateImage = useCallback((direction: 'prev' | 'next') => {
    if (direction === 'next') {
      setCurrentImageIndex((prev) => (prev + 1) % showerImages.length);
    } else {
      setCurrentImageIndex((prev) => (prev === 0 ? showerImages.length - 1 : prev - 1));
    }
  }, [showerImages.length]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!isImageOpen) return;
      
      if (e.key === 'Escape') {
        setIsImageOpen(false);
      } else if (e.key === 'ArrowLeft') {
        navigateImage('prev');
      } else if (e.key === 'ArrowRight') {
        navigateImage('next');
      }
    };
    
    if (isImageOpen) {
      document.addEventListener('keydown', handleKeyPress);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
      document.body.style.overflow = 'unset';
    };
  }, [isImageOpen, navigateImage]);
  const features = [
    {
      icon: Sparkles,
      title: "Frameless Design",
      description: "Clean, modern look that makes any bathroom feel larger",
    },
    {
      icon: Shield,
      title: "Safety Glass",
      description: "Tempered glass that's 4x stronger than regular glass",
    },
    {
      icon: Wrench,
      title: "Custom Fit",
      description: "Precision measured and installed for a perfect fit",
    },
    {
      icon: Droplets,
      title: "Easy Clean Coating",
      description: "Optional coating that repels water and prevents buildup",
    },
  ];

  const showerTypes = [
    "Frameless",
    "Semiframeless",
    "Framed",
    "Bypass Slider",
    "Single Slider",
  ];

  return (
    <section id="showers" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1 relative opacity-0 animate-slide-in-left" style={{ animationDelay: "0.2s" }}>
            <div className="rounded-2xl overflow-hidden shadow-elevated cursor-pointer" onClick={() => {
              setCurrentImageIndex(0);
              setIsImageOpen(true);
            }}>
              <img
                src={showerImage}
                alt="Elegant frameless glass shower enclosure"
                className="w-full h-[500px] lg:h-[600px] object-contain bg-card"
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-4 -right-4 bg-card border border-border rounded-xl p-4 shadow-elevated">
              <p className="text-2xl font-bold text-primary">500+</p>
              <p className="text-sm text-muted-foreground">Showers Installed</p>
            </div>
          </div>

          {/* Full Size Image Dialog */}
          <Dialog open={isImageOpen} onOpenChange={(open) => {
            setIsImageOpen(open);
            if (!open) setCurrentImageIndex(0);
          }}>
            <DialogContent className="max-w-7xl w-full p-0 bg-transparent border-0">
              <div className="relative">
                <button
                  onClick={() => setIsImageOpen(false)}
                  className="absolute top-4 right-4 z-10 bg-primary text-primary-foreground rounded-full p-3 hover:bg-primary/90 transition-colors"
                  aria-label="Close image"
                >
                  <X className="w-6 h-6" />
                </button>
                
                {/* Left Arrow */}
                <button
                  onClick={() => navigateImage('prev')}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-primary text-primary-foreground rounded-full p-3 hover:bg-primary/90 transition-all duration-300 hover:scale-110"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-8 h-8" />
                </button>
                
                {/* Right Arrow */}
                <button
                  onClick={() => navigateImage('next')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-primary text-primary-foreground rounded-full p-3 hover:bg-primary/90 transition-all duration-300 hover:scale-110"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-8 h-8" />
                </button>
                
                <img
                  src={showerImages[currentImageIndex]}
                  alt={`Shower project ${currentImageIndex + 1}`}
                  className="w-full h-auto max-h-[90vh] object-contain rounded-lg"
                />
              </div>
            </DialogContent>
          </Dialog>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <span className="inline-block text-primary font-medium mb-4 text-sm tracking-wide uppercase">Shower Enclosures</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
              Shower Glass That Elevates Your Bathroom
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              From sleek frameless designs to classic framed options, we create custom shower enclosures that combine beauty with functionality.
            </p>

            {/* Features Grid */}
            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4 items-start opacity-0 animate-fade-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Shower Types */}
            <div className="mb-8">
              <p className="text-sm font-medium text-foreground mb-3">Shower Types We Install:</p>
              <div className="flex flex-wrap gap-2">
                {showerTypes.map((type, index) => (
                  <span key={index} className="px-3 py-1.5 text-sm bg-secondary text-secondary-foreground rounded-full">
                    {type}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShowersSection;
