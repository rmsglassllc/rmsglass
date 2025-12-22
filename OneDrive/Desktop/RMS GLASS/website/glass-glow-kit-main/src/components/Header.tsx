import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail, Facebook, Instagram, Linkedin, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import rmsLogo from "@/assets/rms-logo.jpg";
import EstimateForm from "./EstimateForm";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isEstimateFormOpen, setIsEstimateFormOpen] = useState(false);
  const location = useLocation();

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Windows", path: "/windows" },
    { name: "Showers", path: "/showers" },
  ];

  const bottomNavLinks = [
    { name: "Service Area", href: "#service-area" },
    { name: "Contact", href: "#contact" },
  ];

  const moreServicesOptions = [
    { name: "Custom Mirrors", path: "/services/custom-mirrors" },
    { name: "Glass Tabletops", path: "/services/glass-tabletops" },
    { name: "Door Glass", path: "/services/door-glass" },
  ];

  const aboutOptions = [
    { name: "About Us", path: "/about" },
    { name: "Testimonials", path: "/about/testimonials" },
    { name: "FAQs", path: "/about/faqs" },
    { name: "Our Work", path: "/our-work" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "https://www.facebook.com/people/RMS-Glass-LLC/61580609177466/", label: "Facebook" },
    { icon: Instagram, href: "https://www.instagram.com/rmsglassllc/", label: "Instagram" },
    { icon: Linkedin, href: "http://www.linkedin.com/in/randall-stevenson-169462388", label: "LinkedIn" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#1a1a1a] backdrop-blur-md border-b border-[#1a1a1a]">
      {/* Top Bar - Phone, Email & Social Media */}
      <div className="hidden lg:block pt-2 pb-2.5 border-b border-background/10 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Phone Number - Aligned above logo */}
          <a href="tel:+16786289852" className="absolute left-4 sm:left-6 lg:left-8 top-2 flex items-center gap-2 text-background/80 hover:text-background font-medium text-sm">
            <Phone className="w-4 h-4 text-primary" />
            (678) 628-9852
          </a>
          {/* Email - Center */}
          <a href="mailto:rmsglassllc@gmail.com" className="flex items-center justify-center gap-2 text-background/80 hover:text-background font-medium text-sm pt-2">
            <Mail className="w-4 h-4 text-primary" />
            rmsglassllc@gmail.com
          </a>
          {/* Social Media - Right side, aligned above Free Estimate button */}
          <div className="absolute right-4 sm:right-6 lg:right-8 top-1.5 flex items-center gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-background hover:bg-primary/90 transition-colors"
                aria-label={social.label}
              >
                <social.icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">

        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo - Positioned to reach top and extend below */}
          <Link 
            to="/" 
            onClick={handleLogoClick}
            className="absolute left-4 sm:left-6 lg:left-8 top-0 flex items-start z-10"
          >
            <div className="relative">
              {/* White background circle */}
              <div className="absolute inset-0 bg-white rounded-full shadow-lg"></div>
              {/* Logo image with text visible - centered */}
              <img 
                src={rmsLogo} 
                alt="RMS Glass" 
                className="relative h-28 lg:h-32 w-28 lg:w-32 rounded-full object-contain p-2"
                style={{ 
                  filter: 'contrast(1.2)', 
                  transform: 'scale(1.1)',
                  objectPosition: 'center center'
                }}
              />
            </div>
          </Link>
          
          {/* Spacer for logo */}
          <div className="w-28 lg:w-32"></div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              link.path ? (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={link.name === "Home" ? handleHomeClick : undefined}
                  className="text-background hover:text-background/90 transition-colors duration-200 font-medium text-lg"
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-background hover:text-background/90 transition-colors duration-200 font-medium text-lg"
                >
                  {link.name}
                </a>
              )
            ))}
            <DropdownMenu>
              <DropdownMenuTrigger className="text-background hover:text-background/90 transition-colors duration-200 font-medium text-lg flex items-center gap-1">
                More Services
                <ChevronDown className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {moreServicesOptions.map((option) => (
                  <DropdownMenuItem key={option.name} asChild>
                    <Link to={option.path!} className="cursor-pointer">
                      {option.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger className="text-background hover:text-background/90 transition-colors duration-200 font-medium text-lg flex items-center gap-1">
                About
                <ChevronDown className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {aboutOptions.map((option) => (
                  <DropdownMenuItem key={option.name} asChild>
                    <Link to={option.path!} className="cursor-pointer">
                      {option.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {bottomNavLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-background hover:text-background/90 transition-colors duration-200 font-medium text-lg"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Button variant="hero" size="lg" onClick={() => setIsEstimateFormOpen(true)}>
              Free Estimate
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-background" />
            ) : (
              <Menu className="w-6 h-6 text-background" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-background/20 animate-fade-in">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                link.path ? (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="text-background hover:text-background/90 transition-colors duration-200 font-medium text-lg py-3 px-2 hover:bg-background/10 rounded-lg"
                    onClick={(e) => {
                      setIsMenuOpen(false);
                      if (link.name === "Home") {
                        handleHomeClick(e);
                      }
                    }}
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-background hover:text-background/90 transition-colors duration-200 font-medium text-lg py-3 px-2 hover:bg-background/10 rounded-lg"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                )
              ))}
              {bottomNavLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-background hover:text-background/90 transition-colors duration-200 font-medium text-lg py-3 px-2 hover:bg-background/10 rounded-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col">
                <DropdownMenu>
                  <DropdownMenuTrigger className="text-background hover:text-background/90 transition-colors duration-200 font-medium text-lg py-3 px-2 hover:bg-background/10 rounded-lg text-left flex items-center justify-between">
                    More Services
                    <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-48">
                    {moreServicesOptions.map((option) => (
                      <DropdownMenuItem key={option.name} asChild>
                        <Link 
                          to={option.path!} 
                          className="cursor-pointer"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {option.name}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                  <DropdownMenuTrigger className="text-background hover:text-background/90 transition-colors duration-200 font-medium text-lg py-3 px-2 hover:bg-background/10 rounded-lg text-left flex items-center justify-between">
                    About
                    <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-48">
                    {aboutOptions.map((option) => (
                      <DropdownMenuItem key={option.name} asChild>
                        <Link 
                          to={option.path!} 
                          className="cursor-pointer"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {option.name}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <div className="border-t border-background/20 pt-4 mt-2">
                <a href="tel:+16786289852" className="flex items-center gap-2 text-background font-medium py-3 px-2">
                  <Phone className="w-4 h-4 text-primary" />
                  (678) 628-9852
                </a>
                <div className="flex items-center gap-3 py-3 px-2">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-background hover:bg-primary/90 transition-colors"
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
                <Button variant="hero" size="lg" className="w-full mt-2" onClick={() => setIsEstimateFormOpen(true)}>
                  Free Estimate
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
      <EstimateForm open={isEstimateFormOpen} onOpenChange={setIsEstimateFormOpen} />
    </header>
  );
};

export default Header;
