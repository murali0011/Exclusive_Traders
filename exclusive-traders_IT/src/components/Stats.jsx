const Stats = () => {
  const stats = [
    { value: "15+", label: "Years Innovating" },
    { value: "500+", label: "Global Clients" },
    { value: "1.2M sq ft", label: "Smart Warehouse" },
    { value: "99%", label: "AI-Predicted Accuracy" }
  ];

  return (
    <section className="stats py-16 bg-gradient-to-r from-primary to-accent text-white text-center">
      <div className="container mx-auto px-4">
        <div className="stats-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <h3 className="text-4xl font-bold mb-2 text-shadow-neon">{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;