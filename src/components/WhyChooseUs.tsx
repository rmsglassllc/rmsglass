import { Clock, Award, Heart } from "lucide-react";

const benefits = [
  {
    title: "Fast Turnaround",
    description: "We understand urgency. Most projects are completed quickly without sacrificing quality, minimizing disruption to your daily life.",
    icon: Clock,
  },
  {
    title: "Expert Craftsmanship",
    description: "Our skilled team brings years of experience and attention to detail to every installation, ensuring lasting results you'll love.",
    icon: Award,
  },
  {
    title: "Friendly Service",
    description: "We treat every customer like family. From consultation to completion, expect clear communication and respectful service.",
    icon: Heart,
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="mb-4">Why Choose Us</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the RMS Glass difference on every project
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <benefit.icon className="h-10 w-10 text-primary" />
              </div>
              <h3 className="mb-4">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
