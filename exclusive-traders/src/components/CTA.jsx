const CTA = ({ navigateToSection }) => {
  return (
    <section id="cta" className="py-20 bg-secondary text-dark text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-6 text-shadow-neon">Ready to Future-Proof Your Supply Chain?</h2>
        <p className="text-xl mb-8">Contact us for a free consultation on our innovative solutions.</p>
        <button onClick={() => navigateToSection('quote-request')} className="btn bg-primary text-white border-primary">
          Get Started
        </button>
      </div>
    </section>
  );
};

export default CTA;