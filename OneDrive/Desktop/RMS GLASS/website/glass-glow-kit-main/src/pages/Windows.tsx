import { useState, useRef, useEffect, useCallback } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronLeft, ChevronRight, X, Thermometer, Shield, Volume2, Sun } from "lucide-react";

// Import Window Images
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

const Windows = () => {
  const [selectedImage, setSelectedImage] = useState<{ image: string; images: string[]; index: number } | null>(null);
  const windowImages = [window1, window2, window3, window4, window5, window6, window7, window8, window9, window10, window11, window12, window13, window14, window15, window16, window17, window18];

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

  const navigateImage = useCallback((direction: 'prev' | 'next') => {
    if (!selectedImage) return;
    
    const { images, index } = selectedImage;
    let newIndex: number;
    
    if (direction === 'next') {
      newIndex = (index + 1) % images.length;
    } else {
      newIndex = index === 0 ? images.length - 1 : index - 1;
    }
    
    setSelectedImage({
      image: images[newIndex],
      images,
      index: newIndex
    });
  }, [selectedImage]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!selectedImage) return;
      
      if (e.key === 'Escape') {
        setSelectedImage(null);
      } else if (e.key === 'ArrowLeft') {
        navigateImage('prev');
      } else if (e.key === 'ArrowRight') {
        navigateImage('next');
      }
    };
    
    if (selectedImage) {
      document.addEventListener('keydown', handleKeyPress);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
      document.body.style.overflow = 'unset';
    };
  }, [selectedImage, navigateImage]);

  const GallerySection = ({ title, images }: { title: string; images: string[] }) => {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
      if (scrollRef.current) {
        const container = scrollRef.current;
        const scrollAmount = container.clientWidth * 0.8;
        const currentScroll = container.scrollLeft;
        const maxScroll = container.scrollWidth - container.clientWidth;
        
        if (direction === 'right') {
          if (currentScroll >= maxScroll - 10) {
            container.scrollTo({
              left: 0,
              behavior: 'smooth'
            });
          } else {
            container.scrollBy({
              left: scrollAmount,
              behavior: 'smooth'
            });
          }
        } else {
          if (currentScroll <= 10) {
            container.scrollTo({
              left: maxScroll,
              behavior: 'smooth'
            });
          } else {
            container.scrollBy({
              left: -scrollAmount,
              behavior: 'smooth'
            });
          }
        }
      }
    };

    return (
      <div className="mb-16 relative">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-8">{title}</h2>
        <div className="relative px-12">
          {/* Left Arrow */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-primary rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-6 h-6 text-primary-foreground" />
          </button>
          
          {/* Right Arrow */}
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-primary rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-6 h-6 text-primary-foreground" />
          </button>

          <div ref={scrollRef} className="overflow-x-auto scrollbar-hide scroll-smooth">
            <div className="flex gap-6 pb-4" style={{ width: 'max-content' }}>
              {images.map((image, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedImage({ image, images, index })}
                  className="group relative overflow-hidden rounded-xl bg-card border border-border hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 flex-shrink-0 cursor-pointer"
                  style={{ 
                    width: 'calc((100vw - 8rem) / 4)',
                    minWidth: '280px',
                    maxWidth: '320px'
                  }}
                >
                  <img
                    src={image}
                    alt={`Window project ${index + 1}`}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 lg:pt-20">
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>

            {/* Windows Section Content */}
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
              {/* Content */}
              <div>
                <span className="inline-block text-primary font-medium mb-4 text-sm tracking-wide uppercase">Residential Windows</span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                  Windows That Transform Your Home
                </h1>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Whether you're replacing drafty old windows, addressing wood rot issues, or building new, we offer premium glass solutions that enhance comfort, beauty, and value. We can replace just the glass (single or double pane) when the frame is still in good condition, or provide a complete window replacement including the entire frame. Our expert installation prevents future wood rot and protects your home's structural integrity.
                </p>

                {/* Benefits */}
                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex gap-3 p-4 rounded-xl bg-card border border-border">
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
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-elevated">
                  <img
                    src={window6}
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
            </div>
            
            {/* Gallery Section */}
            <GallerySection title="Window Projects" images={windowImages} />
          </div>
        </section>
      </main>
      <Footer />

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 bg-primary text-primary-foreground rounded-full p-3 hover:bg-primary/90 transition-colors z-10"
            aria-label="Close image"
          >
            <X className="w-6 h-6" />
          </button>
          
          {/* Left Arrow */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateImage('prev');
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-primary text-primary-foreground rounded-full p-3 hover:bg-primary/90 transition-all duration-300 hover:scale-110"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          
          {/* Right Arrow */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateImage('next');
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-primary text-primary-foreground rounded-full p-3 hover:bg-primary/90 transition-all duration-300 hover:scale-110"
            aria-label="Next image"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
          
          <div
            className="relative max-w-7xl max-h-[90vh] w-full h-full flex items-center justify-center px-16"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt="Full size view"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Windows;

