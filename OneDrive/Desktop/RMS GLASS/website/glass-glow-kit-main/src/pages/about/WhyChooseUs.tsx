import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const WhyChooseUs = () => {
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
              Why Choose Us
            </h1>
            <div className="max-w-4xl">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                With over a decade of experience, RMS Glass stands out for our commitment to quality, 
                precision, and customer satisfaction. We use only the finest materials and employ 
                skilled craftsmen who take pride in their work.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our attention to detail and dedication to excellence ensures that every project 
                meets the highest standards of quality and craftsmanship.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default WhyChooseUs;


