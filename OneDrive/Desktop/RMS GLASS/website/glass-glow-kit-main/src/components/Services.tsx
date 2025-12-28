import { Maximize2, Layers, DoorOpen, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import mirrorsImage from "@/assets/Mirrors 1.JPEG";
import tabletopsImage from "@/assets/tabletops 4.JPEG";
import doorsImage from "@/assets/doors 6.JPEG";

const Services = () => {
  const services = [
    {
      icon: Maximize2,
      title: "Custom Mirrors",
      description: "Wall mirrors, vanity mirrors, and decorative installations for any room.",
      features: ["Beveled Edges", "Antique Finishes", "Custom Sizes"],
      image: mirrorsImage,
      imagePosition: "left",
      path: "/services/custom-mirrors",
    },
    {
      icon: Layers,
      title: "Glass Tabletops",
      description: "Protective and decorative glass tops for furniture, desks, and dining tables.",
      features: ["Custom Sizes", "Tempered Safety Glass", "Edge Options"],
      image: tabletopsImage,
      imagePosition: "right",
      path: "/services/glass-tabletops",
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-28 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-primary font-medium mb-4 text-sm tracking-wide uppercase">More Services</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
            Complete Glass Solutions
          </h2>
          <p className="text-muted-foreground">
            Beyond windows and showers, we offer a full range of residential glass services.
          </p>
        </div>

        {/* Services Grid - First Two */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`flex gap-6 items-center bg-card border border-border rounded-2xl overflow-hidden hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 opacity-0 animate-scale-in ${
                service.imagePosition === "right" ? "flex-row-reverse" : ""
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="flex-shrink-0 w-48 h-64">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex-1 p-6">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>

                <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
                  {service.title}
                </h3>

                <p className="text-muted-foreground mb-4 leading-relaxed text-sm">
                  {service.description}
                </p>

                <ul className="space-y-2 mb-4">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button variant="ghost" size="sm" className="group" asChild>
                  <Link to={service.path}>
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Door Glass - Centered Below */}
        <div className="flex justify-center max-w-5xl mx-auto">
          <div className="flex gap-6 items-center bg-card border border-border rounded-2xl overflow-hidden hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 opacity-0 animate-scale-in max-w-2xl" style={{ animationDelay: "0.2s" }}>
            {/* Image */}
            <div className="flex-shrink-0 w-48 h-64">
              <img
                src={doorsImage}
                alt="Door Glass"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="flex-1 p-6">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <DoorOpen className="w-7 h-7 text-primary" />
              </div>

              <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
                Door Glass
              </h3>

              <p className="text-muted-foreground mb-4 leading-relaxed text-sm">
                Custom glass doors and panels for interior and exterior applications. Enhance your space with elegant glass door solutions.
              </p>

              <ul className="space-y-2 mb-4">
                <li className="flex items-center gap-2 text-xs text-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Custom Designs
                </li>
                <li className="flex items-center gap-2 text-xs text-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Tempered Safety Glass
                </li>
                <li className="flex items-center gap-2 text-xs text-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Professional Installation
                </li>
              </ul>

              <Button variant="ghost" size="sm" className="group" asChild>
                <Link to="/services/door-glass">
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
