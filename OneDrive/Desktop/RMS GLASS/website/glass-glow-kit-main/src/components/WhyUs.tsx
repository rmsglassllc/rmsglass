import { CheckCircle2, Users, Clock, Shield, Star, Wrench } from "lucide-react";

const WhyUs = () => {
  const reasons = [
    {
      icon: Clock,
      title: "Fast Response",
      description: "Same-day service available for emergencies. We value your time.",
    },
    {
      icon: Shield,
      title: "Fully Insured",
      description: "Complete peace of mind with comprehensive liability coverage.",
    },
    {
      icon: Star,
      title: "Quality Materials",
      description: "Premium glass products backed by manufacturer warranties.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Skilled technicians with years of hands-on experience.",
    },
    {
      icon: CheckCircle2,
      title: "Quality Craftsmanship",
      description: "Meticulous attention to detail in every installation and repair.",
    },
    {
      icon: Wrench,
      title: "Warranty Protection",
      description: "All work guaranteed for your complete satisfaction.",
    },
  ];

  return (
    <section id="why-us" className="py-20 lg:py-28 gradient-hero">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <span className="inline-block text-primary font-medium mb-4">Why Choose Us</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Trusted by Customers & Businesses
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              With over a decade of experience, we've built our reputation on quality workmanship, 
              honest pricing, and exceptional customer service.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <p className="text-3xl lg:text-4xl font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Projects Done</p>
              </div>
              <div className="text-center">
                <p className="text-3xl lg:text-4xl font-bold text-primary">10+</p>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
              <div className="text-center">
                <p className="text-3xl lg:text-4xl font-bold text-primary">100%</p>
                <p className="text-sm text-muted-foreground">Satisfaction</p>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {reasons.map((reason, index) => (
              <div
                key={index}
                className="glass-card rounded-xl p-5 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <reason.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{reason.title}</h3>
                <p className="text-sm text-muted-foreground">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
