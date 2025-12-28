import { useState, useRef, useEffect, useCallback } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronLeft, ChevronRight, X } from "lucide-react";

// Import Door Images
import door1 from "@/assets/Doors 1.JPEG";
import door2 from "@/assets/doors 2.JPEG";
import door3 from "@/assets/doors 3.JPEG";
import door4 from "@/assets/doors 4.JPEG";
import door6 from "@/assets/doors 6.JPEG";
import door7 from "@/assets/doors 7.JPEG";

// Import Mirror Images
import mirror1 from "@/assets/Mirrors 1.JPEG";
import mirror2 from "@/assets/mirrors 2.JPEG";
import mirror3 from "@/assets/mirrors 3.JPEG";
import mirror4 from "@/assets/mirrors 4.JPEG";
import mirror5 from "@/assets/mirrors 5.JPEG";
import mirror6 from "@/assets/mirrors 6.jpg";
import mirror7 from "@/assets/mirrors 7.JPEG";
import mirror8 from "@/assets/mirrors 8.JPEG";
import mirror9 from "@/assets/mirrors 9.JPEG";
import mirror10 from "@/assets/mirrors 10.JPEG";
import mirror11 from "@/assets/mirrors 11.JPEG";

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

const OurWork = () => {
  const [selectedImage, setSelectedImage] = useState<{ image: string; images: string[]; index: number } | null>(null);
  const doorImages = [door1, door2, door3, door4, door6, door7];
  const mirrorImages = [mirror1, mirror2, mirror3, mirror4, mirror5, mirror6, mirror7, mirror8, mirror9, mirror10, mirror11];
  const showerImages = [shower1, shower2, shower3, shower4, shower5, shower6, shower7, shower8, shower9, shower10, shower11, shower12, shower13, shower14, shower15, shower16, shower17, shower18, shower19, shower20, shower21, shower22, shower23, shower24];
  const windowImages = [window1, window2, window3, window4, window5, window6, window7, window8, window9, window10, window11, window12, window13, window14, window15, window16];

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
          // If at or near the end, wrap to beginning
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
          // If at or near the beginning, wrap to end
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
            <div className="mb-12">
              <Link 
                to="/" 
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Link>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
                Our Work
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Explore our portfolio of completed projects showcasing quality craftsmanship and attention to detail.
              </p>
            </div>
            
            {/* Gallery Sections */}
            <GallerySection title="Door Glass" images={doorImages} />
            <GallerySection title="Custom Mirrors" images={mirrorImages} />
            <GallerySection title="Shower Enclosures" images={showerImages} />
            <GallerySection title="Windows" images={windowImages} />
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

export default OurWork;
