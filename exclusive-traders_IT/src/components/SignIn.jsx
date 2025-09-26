import { useState } from 'react';

const SignIn = ({ navigateToPage }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address.');
      return;
    }
    
    // Validate password length
    if (formData.password.length < 6) {
      alert('Password must be at least 6 characters long.');
      return;
    }
    
    // Simulate sign-in (in a real app, verify with backend)
    alert('Signed in successfully! Welcome back.');
    
    // Reset form
    setFormData({
      email: '',
      password: ''
    });
  };

  return (
    <div className="auth-page py-20 bg-dark">
      <div className="container mx-auto px-4">
        <div className="auth-form">
          <h2 className="text-3xl text-secondary text-center mb-8 text-shadow-neon">Sign In</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group mb-6">
              <label htmlFor="signin-email" className="block text-white font-medium mb-2">Email</label>
              <input 
                type="email" 
                id="signin-email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email" 
                className="w-full p-3 border border-gray rounded-md text-base transition-colors duration-300 focus:border-secondary focus:outline-none"
                required 
              />
            </div>
            
            <div className="form-group mb-6">
              <label htmlFor="signin-password" className="block text-white font-medium mb-2">Password</label>
              <input 
                type="password" 
                id="signin-password" 
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password" 
                className="w-full p-3 border border-gray rounded-md text-base transition-colors duration-300 focus:border-secondary focus:outline-none"
                required 
              />
            </div>
            
            <button type="submit" className="btn w-full">Sign In</button>
          </form>
          
          <div className="auth-link text-center mt-4">
            <p className="text-white">
              Don't have an account?{' '}
              <a 
                href="#" 
                onClick={() => navigateToPage('signup')} 
                className="text-secondary no-underline font-medium hover:text-accent"
              >
                Sign Up
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;