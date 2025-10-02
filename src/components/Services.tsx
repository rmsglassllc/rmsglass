import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, Droplet, Frame, Table } from "lucide-react";

const services = [
  {
    title: "Window Repair & Replacement",
    description: "Expert repair and replacement of residential and commercial windows, including energy-efficient upgrades and emergency repairs.",
    icon: Home,
  },
  {
    title: "Shower Doors & Enclosures",
    description: "Custom frameless and framed shower enclosures designed to fit your bathroom perfectly, with premium glass and hardware.",
    icon: Droplet,
  },
  {
    title: "Custom Mirrors",
    description: "Beautifully crafted mirrors for bathrooms, entryways, and accent walls. Custom shapes, sizes, and edge finishes available.",
    icon: Frame,
  },
  {
    title: "Custom Table & Desktop Glass",
    description: "Protective and decorative glass table tops and desk surfaces, precisely cut to your specifications with polished edges.",
    icon: Table,
  },
];

const Services = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="mb-4">What We Do</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional glass solutions for every need, delivered with precision and care
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="transition-smooth hover:shadow-smooth-lg hover:-translate-y-1 border-0 shadow-smooth">
              <CardHeader>
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <service.icon className="h-7 w-7 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
