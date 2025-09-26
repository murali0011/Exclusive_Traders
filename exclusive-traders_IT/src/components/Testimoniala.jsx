import { useState, useEffect } from 'react';

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const testimonials = [
    {
      text: "Exclusive Traders' AI-driven logistics have transformed our supply chain efficiency.",
      author: "- Global Retail CEO"
    },
    {
      text: "Their blockchain inventory system provides unmatched transparency and security.",
      author: "- Pharma Executive"
    },
    {
      text: "Futuristic solutions that deliver real results in a competitive market.",
      author: "- Automotive Supplier"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section id="testimonials" className="py-20 bg-dark text-center">
      <div className="container mx-auto px-4">
        <div className="section-title mb-12">
          <h2 className="text-4xl text-secondary mb-4 text-shadow-neon">What Our Clients Say</h2>
        </div>
        
        <div className="testimonial-slider relative max-w-4xl mx-auto overflow-hidden">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className={`testimonial-slide ${index === currentSlide ? 'block' : 'hidden'}`}
            >
              <p className="italic mb-4">{testimonial.text}</p>
              <cite className="text-secondary">{testimonial.author}</cite>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;