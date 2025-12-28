import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      label: "Call Us",
      value: "(555) 123-4567",
      href: "tel:+15551234567",
    },
    {
      icon: Mail,
      label: "Email",
      value: "hello@rmsglass.com",
      href: "mailto:hello@rmsglass.com",
    },
    {
      icon: MapPin,
      label: "Service Area",
      value: "Greater Metro Area",
    },
    {
      icon: Clock,
      label: "Hours",
      value: "Mon-Sat 8AM-6PM",
    },
  ];

  return (
    <section id="contact" className="py-20 lg:py-28 bg-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,white_0%,transparent_50%)]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-background mb-6">
              Ready to Transform Your Home?
            </h2>
            <p className="text-lg text-background/70 mb-8 leading-relaxed">
              Get a free, no-obligation estimate. Our experts will visit your home, take measurements, and provide a detailed quote.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button size="xl" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Schedule Free Estimate
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button size="xl" variant="outline" className="border-background/20 text-background hover:bg-background/10 bg-transparent">
                Call Us Now
              </Button>
            </div>

            <p className="text-sm text-background/50">
              No pressure. No obligation. Just honest advice.
            </p>
          </div>

          {/* Contact Info */}
          <div className="grid sm:grid-cols-2 gap-4">
            {contactInfo.map((item, index) => (
              <div
                key={index}
                className="bg-background/5 backdrop-blur-sm rounded-xl p-5 border border-background/10"
              >
                <item.icon className="w-5 h-5 text-primary mb-3" />
                <p className="text-sm text-background/60 mb-1">{item.label}</p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-background font-medium hover:text-primary transition-colors"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-background font-medium">{item.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

