import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock, ArrowRight, MessageSquare } from "lucide-react";
import EstimateForm from "./EstimateForm";

const Contact = () => {
  const [isEstimateFormOpen, setIsEstimateFormOpen] = useState(false);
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
              Get Your Free Estimate Today
            </h2>
            <p className="text-lg text-background/70 mb-8 leading-relaxed">
              Get a free, no-obligation estimate. Our experts will visit your home, take measurements, and provide a detailed quote.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button size="xl" className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => setIsEstimateFormOpen(true)}>
                Schedule Free Estimate
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button size="xl" variant="outline" className="border-background/20 text-background hover:bg-background/10 bg-transparent" asChild>
                <a href="tel:+16786289852">Call Us Now</a>
              </Button>
            </div>

            <p className="text-sm text-background/50">
              No pressure. No obligation. Just honest advice.
            </p>
          </div>

          {/* Contact Info */}
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                icon: Phone,
                label: "Call Us",
                value: "(678) 628-9852",
                href: "tel:+16786289852",
              },
              {
                icon: MessageSquare,
                label: "Text Us",
                value: "(770) 910-3480",
                href: "sms:+17709103480",
              },
              {
                icon: Mail,
                label: "Email",
                value: "rmsglassllc@gmail.com",
                href: "mailto:rmsglassllc@gmail.com",
              },
              {
                icon: MapPin,
                label: "Service Area",
                value: "North Georgia & Metro Atlanta",
              },
              {
                icon: Clock,
                label: "Hours",
                value: "8-5 Mon-Fri",
              },
            ].map((item, index) => (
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
      <EstimateForm open={isEstimateFormOpen} onOpenChange={setIsEstimateFormOpen} />
    </section>
  );
};

export default Contact;
