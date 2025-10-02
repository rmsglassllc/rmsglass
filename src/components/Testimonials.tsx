import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    location: "Alpharetta, GA",
    text: "RMS Glass installed a beautiful frameless shower door in our master bath. The quality is outstanding and the team was professional from start to finish. Highly recommend!",
    rating: 5,
  },
  {
    name: "Michael Chen",
    location: "Gainesville, GA",
    text: "Quick response and excellent work. They replaced three broken windows in our commercial building with minimal disruption to our business. Great service!",
    rating: 5,
  },
  {
    name: "Jennifer Rodriguez",
    location: "Roswell, GA",
    text: "We had custom mirrors installed throughout our home and they look amazing. The attention to detail and craftsmanship exceeded our expectations.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="mb-4">What Our Customers Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it—hear from satisfied customers across North Georgia
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-smooth">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
