const Industries = ({ showIndustryProducts }) => {
  const industries = [
    { id: 'food', icon: 'fas fa-wine-bottle', name: 'Food & Beverage' },
    { id: 'pharma', icon: 'fas fa-pills', name: 'Pharmaceuticals' },
    { id: 'retail', icon: 'fas fa-tshirt', name: 'Retail Goods' },
    { id: 'auto', icon: 'fas fa-cogs', name: 'Automotive' },
    { id: 'electronics', icon: 'fas fa-laptop', name: 'Electronics' },
    { id: 'industrial', icon: 'fas fa-tools', name: 'Industrial Parts' },
  ];

  return (
    <section id="industries" className="py-20 bg-dark">
      <div className="container mx-auto px-4">
        <div className="section-title text-center mb-12">
          <h2 className="text-4xl text-secondary mb-4 text-shadow-neon">Industries We Transform</h2>
          <p className="text-gray max-w-2xl mx-auto">
            Specialized solutions for diverse sectors, powered by cutting-edge technology.
          </p>
        </div>
        
        <div className="industries-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {industries.map(industry => (
            <div 
              key={industry.id}
              className="industry-item"
              onClick={() => showIndustryProducts(industry.id)}
            >
              <i className={`${industry.icon} text-3xl text-accent mb-4 text-shadow-neon`}></i>
              <h3 className="text-xl font-semibold">{industry.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;