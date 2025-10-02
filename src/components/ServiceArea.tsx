const ServiceArea = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="mb-4">Service Area</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Proudly serving North Georgia and Metro Atlanta
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="aspect-video rounded-lg overflow-hidden shadow-smooth-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d848488.0053389872!2d-84.63993334064573!3d34.146777429648645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88f5045d6993098d%3A0x66fede2f990b630b!2sNorth%20Georgia!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Service Area Map"
            />
          </div>

          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {["Gainesville", "Alpharetta", "Roswell", "Johns Creek", "Cumming", "Duluth", "Lawrenceville", "Suwanee"].map((city) => (
              <div key={city} className="p-3 bg-background rounded-lg shadow-smooth">
                <p className="font-medium">{city}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceArea;
