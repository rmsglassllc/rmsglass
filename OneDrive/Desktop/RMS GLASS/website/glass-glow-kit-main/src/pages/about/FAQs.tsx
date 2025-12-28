import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const FAQs = () => {
  const faqs = [
    {
      question: "What areas do you serve?",
      answer: "We serve North Georgia and Metro Atlanta, including Cumming, Gainesville, Winder, Canton, Duluth, Buford, Lawrenceville, and surrounding areas."
    },
    {
      question: "Do you offer free estimates?",
      answer: "Yes, we offer free, no-obligation estimates for all our services. Contact us to schedule your estimate today."
    },
    {
      question: "What types of glass services do you provide?",
      answer: "We provide window installation and repair, shower enclosures, custom mirrors, glass tabletops, and emergency glass services."
    },
    {
      question: "Can you replace just the glass without replacing the entire frame?",
      answer: "Absolutely! We can replace just the glass (single or double pane) for a cost-effective solution when the frame is still in good condition. This is often a more economical option than full window replacement."
    },
    {
      question: "How long does installation typically take?",
      answer: "Installation times vary depending on the project scope. Simple repairs may take a few hours, while full window replacements or custom shower enclosures typically take a day or half a day. We'll provide a timeline during your estimate."
    },
    {
      question: "Do you offer warranties?",
      answer: "Yes, we stand behind our work with warranties on our installations. Specific warranty details will be discussed during your estimate."
    },
    {
      question: "Are you licensed and insured?",
      answer: "Yes, we are fully licensed and insured for your protection and peace of mind."
    }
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
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Frequently Asked Questions
            </h1>
            <div className="max-w-4xl space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default FAQs;

