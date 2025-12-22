import { Phone, Mail, MapPin, MessageSquare } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import rmsLogo from "@/assets/rms-logo.jpg";

const Footer = () => {
  const location = useLocation();
  
  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname === "/") {
      e.preventDefault();
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const services = [
    { name: "Window Installation", path: "/windows" },
    { name: "Window Repair", path: "/windows" },
    { name: "Shower Enclosures", path: "/showers" },
    { name: "Custom Mirrors", path: "/services/custom-mirrors" },
    { name: "Glass Tabletops", path: "/services/glass-tabletops" },
    { name: "Emergency Service", path: "/#contact", isContact: true },
  ];

  const areas = [
    "Cumming",
    "Gainesville",
    "Winder",
    "Canton",
    "Duluth",
    "Buford",
    "Lawrenceville",
    "Surrounding Areas",
  ];

  return (
    <footer className="bg-[#1a1a1a] text-background/90 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <div className="relative inline-block">
                {/* White background circle */}
                <div className="absolute inset-0 bg-white rounded-full shadow-lg border-4 border-black"></div>
                {/* Inner black border */}
                <div className="absolute inset-2 bg-transparent rounded-full border-2 border-black"></div>
                {/* Logo image with text visible - centered */}
                <img 
                  src={rmsLogo} 
                  alt="RMS Glass" 
                  className="relative h-20 w-20 rounded-full object-contain p-2"
                  style={{ 
                    filter: 'contrast(1.2)', 
                    transform: 'scale(1.1)',
                    objectPosition: 'center center'
                  }}
                />
              </div>
            </div>
            <p className="text-background/60 mb-6 leading-relaxed text-sm">
              Your trusted residential glass specialists. Serving customers with quality craftsmanship for over a decade.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-background mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  {service.isContact ? (
                    <a 
                      href="/#contact" 
                      onClick={handleContactClick}
                      className="text-background/60 hover:text-background transition-colors text-sm"
                    >
                      {service.name}
                    </a>
                  ) : (
                    <Link 
                      to={service.path} 
                      className="text-background/60 hover:text-background transition-colors text-sm"
                    >
                      {service.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="font-semibold text-background mb-4">Service Areas</h4>
            <ul className="space-y-2">
              {areas.map((area, index) => (
                <li key={index}>
                  <span className="text-background/60 text-sm">{area}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-background mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-background/60 text-sm">
                <Phone className="w-4 h-4 text-primary" />
                <a href="tel:+16786289852" className="hover:text-background transition-colors">
                  (678) 628-9852
                </a>
              </li>
              <li className="flex items-center gap-3 text-background/60 text-sm">
                <MessageSquare className="w-4 h-4 text-primary" />
                <a href="sms:+17709103480" className="hover:text-background transition-colors">
                  (770) 910-3480
                </a>
              </li>
              <li className="flex items-center gap-3 text-background/60 text-sm">
                <Mail className="w-4 h-4 text-primary" />
                <a href="mailto:rmsglassllc@gmail.com" className="hover:text-background transition-colors">
                  rmsglassllc@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-background/60 text-sm">
                <MapPin className="w-4 h-4 text-primary mt-0.5" />
                <span>Serving North Georgia & Metro Atlanta</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/40 text-sm">
            &copy; {new Date().getFullYear()} RMS Glass. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-background/40 hover:text-background transition-colors">Privacy Policy</a>
            <a href="#" className="text-background/40 hover:text-background transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
