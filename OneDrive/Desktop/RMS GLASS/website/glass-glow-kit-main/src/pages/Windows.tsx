import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Thermometer, Shield, Volume2, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import heroImage from "@/assets/hero-home-windows.jpg";

const Windows = () => {
  const benefits = [
    {
      icon: Thermometer,
      title: "Energy Efficient",
      description: "Reduce energy bills with double & triple pane options",
    },
    {
      icon: Volume2,
      title: "Noise Reduction",
      description: "Enjoy a quieter home with sound-dampening glass",
    },
    {
      icon: Shield,
      title: "Enhanced Security",
      description: "Tempered and laminated glass for added protection",
    },
    {
      icon: Sun,
      title: "UV Protection",
      description: "Low-E coatings protect furniture from fading",
    },
  ];

  const windowTypes = [
    "Picture Windows",
    "Double Hung",
    "Casement Windows",
    "Bay & Bow Windows",
    "Sliding Windows",
    "Custom Shapes",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 lg:pt-20">
        {/* Hero Section */}
        <section className="py-20 lg:py-28 gradient-warm">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Content */}
              <div>
                <span className="inline-block text-primary font-medium mb-4 text-sm tracking-wide uppercase">Residential Windows</span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
                  Windows That Transform Your Home
                </h1>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Whether you're replacing drafty old windows or building new, we offer premium glass solutions that enhance comfort, beauty, and value.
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

                <Button variant="hero" size="lg">
                  Schedule Window Consultation
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>

              {/* Image */}
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-elevated">
                  <img
                    src={heroImage}
                    alt="Modern residential windows with beautiful natural light"
                    className="w-full h-[400px] lg:h-[500px] object-cover"
                  />
                </div>
                {/* Floating Badge */}
                <div className="absolute -bottom-4 -left-4 bg-primary text-primary-foreground rounded-xl p-4 shadow-elevated">
                  <p className="text-2xl font-bold">15+</p>
                  <p className="text-sm opacity-90">Years Experience</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Content Section */}
        <section className="py-20 lg:py-28 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6 text-center">
                Why Choose RMS Glass for Your Windows?
              </h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  At RMS Glass, we understand that windows are more than just openings in your walls—they're essential elements that affect your home's comfort, energy efficiency, and aesthetic appeal. Our expert team brings years of experience and attention to detail to every installation.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  We work with leading manufacturers to offer you the best selection of energy-efficient windows, including double and triple-pane options with Low-E coatings. Our custom-fit installations ensure a perfect seal, reducing drafts and lowering your energy costs.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  From initial consultation to final installation, we're committed to providing exceptional service and quality craftsmanship. Contact us today for a free estimate and see how we can transform your home with beautiful, efficient windows.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Windows;

