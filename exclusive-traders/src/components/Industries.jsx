const Industries = ({ showIndustryProducts }) => {
  const industries = [
  { id: 'Chocolate', icon: 'fas fa-cookie', name: 'Chocolate' },
  { id: 'Rice', icon: 'fas fa-seedling', name: 'Wheat' }, // Changed name to Wheat, kept seedling for grains
  { id: 'Perfumes', icon: 'fas fa-spray-can', name: 'Perfumes' },
  { id: 'Clothes', icon: 'fas fa-tshirt', name: 'Clothes' },
  { id: 'Electronics', icon: 'fas fa-laptop', name: 'Electronics' },
  { id: 'Fruits', icon: 'fas fa-apple-alt', name: 'Fruits' },
  { id: 'Vegetables', icon: 'fas fa-carrot', name: 'Vegetables' },
  { id: 'Spices', icon: 'fas fa-pepper-hot', name: 'Spices' },
  { id: 'Pulses', icon: 'fas fa-seedling', name: 'Pulses' },
  { id: 'Dry Fruits', icon: 'fas fa-seedling', name: 'Dry Fruits' }, // Seedling for almonds
  { id: 'Flowers', icon: 'fas fa-leaf', name: 'Rose' }, // Leaf for rose
  { id: 'Oil', icon: 'fas fa-oil-can', name: 'Oil' },
  { id: 'Beverages', icon: 'fas fa-glass-water', name: 'Beverages' },
  { id: 'Tea', icon: 'fas fa-mug-hot', name: 'Tea' },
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