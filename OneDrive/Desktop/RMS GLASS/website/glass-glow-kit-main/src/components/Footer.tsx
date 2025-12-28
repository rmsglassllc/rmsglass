import { Phone, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import rmsLogo from "@/assets/rms-logo.jpg";

const Footer = () => {
  const services = [
    "Window Installation",
    "Window Repair",
    "Shower Enclosures",
    "Custom Mirrors",
    "Glass Tabletops",
    "Emergency Service",
  ];

  const areas = [
    "Oakwood Heights",
    "Riverside",
    "Maple Grove",
    "Downtown",
    "Westside",
    "Surrounding Areas",
  ];

  return (
    <footer className="bg-foreground text-background/90 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <Link to="/">
                <img 
                  src={rmsLogo} 
                  alt="RMS Glass" 
                  className="h-20 w-auto brightness-0 invert"
                />
              </Link>
            </div>
            <p className="text-background/60 mb-6 leading-relaxed text-sm">
              Your trusted residential glass specialists. Serving homeowners with quality craftsmanship since 2009.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-background mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <Link to="/#services" className="text-background/60 hover:text-background transition-colors text-sm">
                    {service}
                  </Link>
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
                <a href="tel:+15551234567" className="hover:text-background transition-colors">
                  (555) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-3 text-background/60 text-sm">
                <Mail className="w-4 h-4 text-primary" />
                <a href="mailto:hello@rmsglass.com" className="hover:text-background transition-colors">
                  hello@rmsglass.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-background/60 text-sm">
                <MapPin className="w-4 h-4 text-primary mt-0.5" />
                <span>Serving the Greater Metro Area</span>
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
            <Link to="#" className="text-background/40 hover:text-background transition-colors">Privacy Policy</Link>
            <Link to="#" className="text-background/40 hover:text-background transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

