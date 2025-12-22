import { useState, useEffect, useCallback } from "react";
import { Thermometer, Shield, Volume2, Sun, ChevronLeft, ChevronRight, X } from "lucide-react";
import window1 from "@/assets/windows 1.png";
import window2 from "@/assets/windows 2.JPEG";
import window3 from "@/assets/windows 3.JPEG";
import window4 from "@/assets/windows 4.JPEG";
import window5 from "@/assets/windows 5.JPEG";
import window6 from "@/assets/windows 6.JPEG";
import window7 from "@/assets/windows 7.JPEG";
import window8 from "@/assets/windows 8.JPEG";
import window9 from "@/assets/windows 9.JPEG";
import window10 from "@/assets/windows 10.JPEG";
import window11 from "@/assets/windows 11.JPEG";
import window12 from "@/assets/windows 12.JPEG";
import window13 from "@/assets/windows 13.JPEG";
import window14 from "@/assets/windows 14.JPEG";
import window15 from "@/assets/windows 15.JPEG";
import window16 from "@/assets/windows 16.jpg";
import window17 from "@/assets/windows 17.jpg";
import window18 from "@/assets/windows 18.jpg";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";

const WindowsSection = () => {
  const [isImageOpen, setIsImageOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  // Put current image (window1) first, then all others
  const windowImages = [window1, window2, window3, window4, window5, window6, window7, window8, window9, window10, window11, window12, window13, window14, window15, window16, window17, window18];

  const navigateImage = useCallback((direction: 'prev' | 'next') => {
    if (direction === 'next') {
      setCurrentImageIndex((prev) => (prev + 1) % windowImages.length);
    } else {
      setCurrentImageIndex((prev) => (prev === 0 ? windowImages.length - 1 : prev - 1));
    }
  }, [windowImages.length]);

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
  const benefits = [
    {
      icon: Thermometer,
      title: "Energy Efficient",
      description: "Reduce energy bills with double & triple pane options",
    },
    {
      icon: Sun,
      title: "UV Protection",
      description: "Low-E coatings protect furniture from fading",
    },
    {
      icon: Shield,
      title: "Enhanced Security",
      description: "Tempered and laminated glass for added protection",
    },
    {
      icon: Volume2,
      title: "Noise Reduction",
      description: "Enjoy a quieter home with sound-dampening glass",
    },
  ];

  const windowTypes = [
    "Picture Windows",
    "Double Hung",
    "Single Hung",
    "Casement Windows",
    "Bay & Bow Windows",
    "Sliding Windows",
    "Custom Shapes",
    "Double/Single Pane Glass Only",
  ];

  return (
    <section id="windows" className="py-20 lg:py-28 gradient-warm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <span className="inline-block text-primary font-medium mb-4 text-sm tracking-wide uppercase">Residential Windows</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
              Windows That Transform Your Home
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Whether you're replacing drafty old windows, addressing wood rot issues, or building new, we offer premium glass solutions that enhance comfort, beauty, and value. We can replace just the glass (single or double pane) when the frame is still in good condition, or provide a complete window replacement including the entire frame. Our expert installation prevents future wood rot and protects your home's structural integrity.
            </p>

            {/* Benefits */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex gap-3 p-4 rounded-xl bg-card border border-border opacity-0 animate-fade-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm">{benefit.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Window Types */}
            <div className="mb-8">
              <p className="text-sm font-medium text-foreground mb-3">Window Types We Install:</p>
              <div className="flex flex-wrap gap-2">
                {windowTypes.map((type, index) => (
                  <span key={index} className="px-3 py-1.5 text-sm bg-secondary text-secondary-foreground rounded-full">
                    {type}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative opacity-0 animate-slide-in-right" style={{ animationDelay: "0.2s" }}>
            <div className="rounded-2xl overflow-hidden shadow-elevated cursor-pointer" onClick={() => {
              setCurrentImageIndex(0);
              setIsImageOpen(true);
            }}>
              <img
                src={window1}
                alt="Modern residential windows with beautiful natural light"
                className="w-full h-[500px] lg:h-[600px] object-contain bg-card"
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-4 -left-4 bg-primary text-primary-foreground rounded-xl p-4 shadow-elevated">
              <p className="text-2xl font-bold">12+</p>
              <p className="text-sm opacity-90">Years Experience</p>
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
                  src={windowImages[currentImageIndex]}
                  alt={`Window project ${currentImageIndex + 1}`}
                  className="w-full h-auto max-h-[90vh] object-contain rounded-lg"
                />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
};

export default WindowsSection;
