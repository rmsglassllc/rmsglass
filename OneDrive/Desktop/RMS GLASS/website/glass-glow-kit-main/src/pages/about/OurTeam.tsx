import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const OurTeam = () => {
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
              Our Team
            </h1>
            <div className="max-w-4xl">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Our experienced team of glass professionals brings years of expertise to every project. 
                We're committed to delivering quality craftsmanship and exceptional customer service.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Each team member is trained in the latest techniques and uses only the highest quality 
                materials to ensure lasting results for our customers.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default OurTeam;


