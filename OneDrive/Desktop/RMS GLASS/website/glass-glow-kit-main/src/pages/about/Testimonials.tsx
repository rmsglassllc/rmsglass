import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft, Star, Quote, Copy, Check } from "lucide-react";

const Testimonials = () => {
  const reviewLink = "https://g.page/r/CSIArDHXX7yQEAE/review";
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(reviewLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const testimonials = [
    {
      name: "Sue Caldwell",
      location: "Duluth, GA",
      text: "Reasonable price Randall was very professional and able to replace window and it looks great! A new window was ordered and received within 2 weeks. Randall was able to replace quickly and he did an awesome job! Very happy.",
      rating: 5,
      service: "Window Replacement",
    },
    {
      name: "Susan McGrail",
      location: "Cumming, GA",
      text: "Randall provided us a free quote, giving us his expert opinion on what our home windows needed in order to seal properly. He was available to do the work the following day and did a fantastic job on the repairs for a very fair price. In addition he was very personable and professional. I would hire him in the future.",
      rating: 5,
      service: "Window Repair",
    },
    {
      name: "Jon D",
      location: "Canton, GA",
      text: "Reasonable price RMS Fixed my cracked window fast! Great communication and very professional at a good price.",
      rating: 5,
      service: "Window Repair",
    },
    {
      name: "H Najdek",
      location: "Cumming, GA",
      text: "Very professional. Highly recommend",
      rating: 5,
      service: "Glass Service",
    },
    {
      name: "Doug F",
      location: "Winder, GA",
      text: "Great price I had a window replaced by RMS Glass and the experience was fantastic from start to finish. They were professional, affordable, and friendly, a rare combination these days! The quality of the work was excellent, and the everything was done with a great attention to detail. I highly recommend RMS Glass to anyone needing window repairs or replacements!",
      rating: 5,
      service: "Window Replacement",
    },
    {
      name: "Michael Carbery",
      location: "Gainesville, GA",
      text: "Great price Had an amazing experience with RMS Glass! Randy was very professional and personable. Randy came out and took care of my broken window at a good price. Will definitely calling again!",
      rating: 5,
      service: "Window Repair",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 lg:pt-20">
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Link 
              to="/#about" 
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to About
            </Link>
            
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-block text-primary font-medium mb-4 text-sm tracking-wide uppercase">What Customers Say</span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
                Trusted by Your Neighbors
              </h1>
              <p className="text-muted-foreground text-lg">
                Real reviews from real customers in your community.
              </p>
            </div>

            {/* Testimonials Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-16">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-card border border-border rounded-2xl p-6 relative"
                >
                  {/* Quote Icon */}
                  <Quote className="w-8 h-8 text-primary/20 absolute top-6 right-6" />

                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>

                  {/* Service Tag */}
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full mb-4">
                    {testimonial.service}
                  </span>

                  {/* Text */}
                  <p className="text-foreground mb-6 leading-relaxed">
                    "{testimonial.text}"
                  </p>

                  {/* Author */}
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-16 border-t border-border mb-16">
              {[
                { value: "1,000+", label: "Happy Customers" },
                { value: "12+", label: "Years Experience" },
                { value: "5.0", label: "Average Rating" },
                { value: "100%", label: "Satisfaction Rate" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-3xl lg:text-4xl font-bold text-primary">{stat.value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Review Link & QR Code Section */}
            <div className="max-w-4xl mx-auto bg-card border border-border rounded-2xl p-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8 text-center">
                Share Your Review
              </h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                {/* Review Link */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Review link
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={reviewLink}
                      readOnly
                      className="flex-1 px-4 py-2 bg-background border border-border rounded-lg text-foreground text-sm"
                    />
                    <button
                      onClick={copyToClipboard}
                      className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
                      aria-label="Copy review link"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span className="text-sm">Copied</span>
                        </>
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {copied && (
                    <p className="text-sm text-primary mt-2">Review link copied</p>
                  )}
                </div>

                {/* QR Code */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    Share your reviews QR code
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Right-click and select "Save Image As..." so you can share your QR code with customers
                  </p>
                  <div className="flex justify-center">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(reviewLink)}`}
                      alt="Google Review QR Code"
                      className="w-48 h-48 border-2 border-border rounded-lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Testimonials;

