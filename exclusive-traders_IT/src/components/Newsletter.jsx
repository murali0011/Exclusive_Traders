import { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }
    
    // Save to localStorage
    localStorage.setItem('newsletter-' + Date.now(), email);
    alert('Subscribed successfully! You will receive updates soon.');
    
    // Reset form
    setEmail('');
  };

  return (
    <section className="newsletter py-12 bg-primary text-center">
      <div className="container mx-auto px-4">
        <h3 className="text-2xl text-secondary mb-4">Stay Updated with Logistics Innovations</h3>
        <form onSubmit={handleSubmit} className="max-w-md mx-auto flex gap-4">
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email" 
            className="flex-1 p-3 rounded-md border-none"
            required 
          />
          <button type="submit" className="bg-secondary text-dark py-3 px-6 rounded-md border-none cursor-pointer">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;