import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const OurStory = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 lg:pt-20">
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Link 
              to="/#about" 
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to About
            </Link>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Our Story
            </h1>
            <div className="max-w-4xl prose prose-lg">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                RMS Glass was founded with a simple mission: to provide exceptional glass solutions 
                with unmatched craftsmanship and customer service. Since our inception, we've been 
                dedicated to serving North Georgia and Metro Atlanta with quality workmanship.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our commitment to excellence has made us a trusted name in residential and commercial 
                glass services. We take pride in every project, ensuring precision and attention to 
                detail in every installation.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default OurStory;


