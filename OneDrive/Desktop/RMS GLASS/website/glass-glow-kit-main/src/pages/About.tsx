import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft, Home, Droplet, Hash, Grid } from "lucide-react";

const About = () => {
  const services = [
    {
      icon: Home,
      title: "Window Repair & Replacement",
      description: "Expert repair and replacement of residential and commercial windows. We handle everything from broken panes to full window replacements, ensuring energy efficiency and perfect fit.",
    },
    {
      icon: Droplet,
      title: "Shower Doors & Enclosures",
      description: "Custom frameless and framed shower enclosures that transform your bathroom. We offer a variety of styles and finishes to match your design vision.",
    },
    {
      icon: Hash,
      title: "Custom Mirrors",
      description: "Beautifully crafted mirrors for bathrooms, entryways, and accent walls. Custom sizes and finishes available to complement any space.",
    },
    {
      icon: Grid,
      title: "Custom Table & Desktop Glass",
      description: "Protective and decorative glass table tops and desk surfaces. Perfect for protecting furniture while adding a modern, elegant touch.",
    },
  ];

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

            {/* About RMS Glass Section */}
            <div className="max-w-4xl mx-auto mb-20">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6 text-center">
                About RMS Glass
              </h1>
              
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed mb-8">
                <p>
                  With years of experience serving North Georgia and Metro Atlanta, RMS Glass has built a reputation for delivering exceptional glass solutions with unmatched craftsmanship and customer service. Whether you're a customer looking to upgrade your space, a property manager needing reliable repairs, or a builder requiring precise installations, we bring expertise and dedication to every project.
                </p>
                <p>
                  Our team takes pride in meticulous craftsmanship—using high-quality materials and precise installation to deliver lasting results. Every piece is carefully measured, fabricated, and installed to fit your space perfectly.
                </p>
              </div>

              {/* Experience Box */}
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-6 max-w-xs mx-auto">
                <p className="text-2xl font-bold text-foreground text-center">12+ Years of Experience</p>
              </div>
            </div>

            {/* What We Do Section */}
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">
                  What We Do
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Professional glass solutions for every need, delivered with precision and care
                </p>
              </div>

              {/* Services Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {services.map((service, index) => (
                  <div
                    key={index}
                    className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;

