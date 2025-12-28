import { useState, useRef, useEffect, useCallback } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft, Layers, ChevronLeft, ChevronRight, X } from "lucide-react";
import tabletopsImage from "@/assets/tabletops 4.JPEG";
import tabletops1 from "@/assets/Tabletops 1.JPEG";
import tabletops3 from "@/assets/tabletops 3.JPEG";
import tabletops4 from "@/assets/tabletops 4.JPEG";

const GlassTabletops = () => {
  const [selectedImage, setSelectedImage] = useState<{ image: string; images: string[]; index: number } | null>(null);
  const tabletopsImages = [tabletops1, tabletops3, tabletops4];
  
  const features = [
    "Custom Sizes",
    "Tempered Safety Glass",
    "Edge Options"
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
            container.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
          }
        } else {
          if (currentScroll <= 10) {
            container.scrollTo({ left: maxScroll, behavior: 'smooth' });
          } else {
            container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
          }
        }
      }
    };

    return (
      <div className="mb-16 relative">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-8">{title}</h2>
        <div className="relative px-12">
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-primary rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-6 h-6 text-primary-foreground" />
          </button>
          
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
                    alt={`${title} project ${index + 1}`}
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
            
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-12">
              {/* Content */}
              <div>
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Layers className="w-7 h-7 text-primary" />
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  Glass Tabletops
                </h1>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Protective and decorative glass tops for furniture, desks, and dining tables. 
                  Add elegance and protection to your furniture with custom glass tabletops.
                </p>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-foreground mb-4">Features:</h3>
                  <ul className="space-y-3">
                    {features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-primary" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Image */}
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-elevated">
                  <img
                    src={tabletopsImage}
                    alt="Glass Tabletops"
                    className="w-full h-[400px] lg:h-[500px] object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Gallery Section */}
            <GallerySection title="Glass Tabletops Gallery" images={tabletopsImages} />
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

export default GlassTabletops;

