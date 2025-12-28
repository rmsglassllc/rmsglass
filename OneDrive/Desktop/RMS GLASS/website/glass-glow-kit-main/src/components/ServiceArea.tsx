import { useState } from "react";
import { MapPin } from "lucide-react";

const ServiceArea = () => {
  const serviceAreas = [
    "Cumming",
    "Alpharetta",
    "Buford",
    "Dahlonega",
    "Dawsonville",
    "Duluth",
    "Flowery Branch",
    "Gainesville",
    "Johns Creek",
    "Milton",
    "Oakwood",
    "Peachtree Corners",
    "Roswell",
    "Sandy Springs",
    "Sugar Hill",
    "Suwanee",
  ];

  const [selectedArea, setSelectedArea] = useState<string | null>(null);

  // Google Maps embed URL for Cumming, GA area (2450 Freedom Pkwy Suite 203, Cumming, GA 30041)
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3308.5!2d-84.1394!3d34.2073!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88f5a1a2b3c4d5e6%3A0x1234567890abcdef!2s2450%20Freedom%20Pkwy%20Suite%20203%2C%20Cumming%2C%20GA%2030041!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus";

  return (
    <section id="service-area" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">
            Our Service Area
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We proudly serve North Georgia and Metro Atlanta with fast, professional glass solutions for residential and commercial properties.
          </p>
        </div>

        {/* Map Container */}
        <div className="mb-12 rounded-xl overflow-hidden shadow-lg border border-border">
          <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ position: "absolute", top: 0, left: 0, border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="RMS Glass Service Area Map"
              className="w-full h-full"
            />
          </div>
        </div>

        {/* Service Area Buttons */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-foreground mb-6 text-center">
            Cities We Serve
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {serviceAreas.map((area) => (
              <button
                key={area}
                onClick={() => setSelectedArea(selectedArea === area ? null : area)}
                className={`
                  px-4 py-3 rounded-lg font-medium text-sm transition-all duration-200
                  ${
                    selectedArea === area
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "bg-card text-card-foreground hover:bg-muted border border-border hover:border-primary/50"
                  }
                `}
              >
                {area}
              </button>
            ))}
          </div>
        </div>

        {/* Location Info */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">Our Location</h4>
              <p className="text-muted-foreground">
                2450 Freedom Pkwy Suite 203<br />
                Cumming, GA 30041
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceArea;

