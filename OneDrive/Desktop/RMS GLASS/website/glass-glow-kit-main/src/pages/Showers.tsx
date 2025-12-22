import { useState, useRef, useEffect, useCallback } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronLeft, ChevronRight, X, Sparkles, Shield, Droplets, Wrench } from "lucide-react";

// Import Shower Images
import shower1 from "@/assets/showers 1.JPEG";
import shower2 from "@/assets/showers 2.JPEG";
import shower3 from "@/assets/Showers 3.JPEG";
import shower4 from "@/assets/showers 4.JPEG";
import shower5 from "@/assets/showers 5.JPEG";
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

const Showers = () => {
  const [selectedImage, setSelectedImage] = useState<{ image: string; images: string[]; index: number } | null>(null);
  const showerImages = [shower1, shower2, shower3, shower4, shower5, shower6, shower7, shower8, shower9, shower10, shower11, shower12, shower13, shower14, shower15, shower16, shower17, shower18, shower19, shower20, shower21, shower22, shower23, shower24, shower25, shower26, shower27];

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
                    alt={`Shower project ${index + 1}`}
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

            {/* Showers Section Content */}
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
              {/* Content */}
              <div>
                <span className="inline-block text-primary font-medium mb-4 text-sm tracking-wide uppercase">Shower Enclosures</span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                  Shower Glass That Elevates Your Bathroom
                </h1>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  From sleek frameless designs to classic framed options, we create custom shower enclosures that combine beauty with functionality. Our expert team works with you to design the perfect shower solution for your space, ensuring a perfect fit and stunning results that transform your bathroom.
                </p>

                {/* Features */}
                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  {features.map((feature, index) => (
                    <div key={index} className="flex gap-3 p-4 rounded-xl bg-card border border-border">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <feature.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground text-sm">{feature.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{feature.description}</p>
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

              {/* Image */}
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-elevated">
                  <img
                    src={shower20}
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
            </div>
            
            {/* Gallery Section */}
            <GallerySection title="Shower Projects" images={showerImages} />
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

export default Showers;

