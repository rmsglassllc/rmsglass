import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Sparkles, Shield, Droplets, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import showerImage from "@/assets/shower-glass.jpg";

const Showers = () => {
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
      icon: Droplets,
      title: "Easy Clean Coating",
      description: "Optional coating that repels water and prevents buildup",
    },
    {
      icon: Wrench,
      title: "Custom Fit",
      description: "Precision measured and installed for a perfect fit",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 lg:pt-20">
        {/* Hero Section */}
        <section className="py-20 lg:py-28 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Image */}
              <div className="order-2 lg:order-1 relative">
                <div className="rounded-2xl overflow-hidden shadow-elevated">
                  <img
                    src={showerImage}
                    alt="Elegant frameless glass shower enclosure"
                    className="w-full h-[400px] lg:h-[500px] object-cover"
                  />
                </div>
                {/* Floating Badge */}
                <div className="absolute -bottom-4 -right-4 bg-card border border-border rounded-xl p-4 shadow-elevated">
                  <p className="text-2xl font-bold text-primary">500+</p>
                  <p className="text-sm text-muted-foreground">Showers Installed</p>
                </div>
              </div>

              {/* Content */}
              <div className="order-1 lg:order-2">
                <span className="inline-block text-primary font-medium mb-4 text-sm tracking-wide uppercase">Shower Enclosures</span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
                  Shower Glass That Elevates Your Bathroom
                </h1>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  From sleek frameless designs to classic framed options, we create custom shower enclosures that combine beauty with functionality.
                </p>

                {/* Features Grid */}
                <div className="space-y-4 mb-8">
                  {features.map((feature, index) => (
                    <div key={index} className="flex gap-4 items-start">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <feature.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{feature.title}</h4>
                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Button variant="hero" size="lg">
                  Design Your Shower
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Content Section */}
        <section className="py-20 lg:py-28 bg-secondary/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6 text-center">
                Custom Shower Enclosures Tailored to Your Style
              </h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Transform your bathroom into a luxurious retreat with our custom shower enclosures. Whether you prefer the minimalist elegance of frameless glass or the classic appeal of framed designs, we have the perfect solution for your space.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Our expert team takes precise measurements to ensure a perfect fit, and we use only the highest quality tempered glass for safety and durability. With optional easy-clean coatings, maintenance becomes effortless, keeping your shower looking pristine for years to come.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We've installed over 500 shower enclosures throughout the area, and our commitment to quality craftsmanship shows in every project. Let us help you create the bathroom of your dreams with a beautiful, custom shower enclosure.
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

export default Showers;

