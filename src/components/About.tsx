const About = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-6">About RMS Glass</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            With years of experience serving North Georgia and Metro Atlanta, RMS Glass has built a reputation for delivering exceptional glass solutions with unmatched craftsmanship and customer service. Whether you're a homeowner looking to upgrade your space, a property manager needing reliable repairs, or a builder requiring precise installations, we bring expertise and dedication to every project.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our team takes pride in transforming spaces with high-quality glass products and professional installation. We understand that your time and investment matter, which is why we focus on fast turnaround times without compromising on quality.
          </p>
          <div className="mt-8 inline-flex items-center gap-2 bg-primary/10 px-6 py-3 rounded-lg">
            <span className="text-3xl font-bold text-primary">15+</span>
            <span className="text-lg font-medium">Years of Service</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
