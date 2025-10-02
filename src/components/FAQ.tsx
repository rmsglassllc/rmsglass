import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How quickly can you complete a job?",
    answer: "Most residential projects are completed within 1-3 days, depending on the scope. Emergency repairs can often be handled same-day or next-day. We'll provide a specific timeline during your free consultation.",
  },
  {
    question: "Do you offer free consultations?",
    answer: "Yes! We provide free estimates and consultations for all projects. We'll assess your needs, take measurements, and provide a detailed quote with no obligation.",
  },
  {
    question: "Do you serve commercial properties?",
    answer: "Absolutely. We work with property managers, business owners, and contractors on commercial glass projects of all sizes, from storefronts to office buildings.",
  },
  {
    question: "What areas do you service?",
    answer: "We proudly serve North Georgia and Metro Atlanta, including Gainesville, Alpharetta, Roswell, Johns Creek, Cumming, and surrounding communities.",
  },
  {
    question: "Are your glass products energy efficient?",
    answer: "Yes! We offer energy-efficient glass options for windows and doors that can help reduce your heating and cooling costs while improving comfort.",
  },
  {
    question: "Do you handle insurance claims?",
    answer: "Yes, we work with insurance companies regularly and can help guide you through the claims process for covered repairs and replacements.",
  },
];

const FAQ = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about our services
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border rounded-lg px-6 shadow-smooth bg-card"
              >
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
