import { useState } from 'react';

const SignUp = ({ navigateToPage }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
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
    
    // Validate password match
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match.');
      return;
    }
    
    // Validate all fields are filled
    if (!formData.name) {
      alert('Please enter your name.');
      return;
    }
    
    // Save to localStorage
    localStorage.setItem('user-' + formData.email, JSON.stringify(formData));
    alert('Signed up successfully! You can now sign in.');
    
    // Reset form and redirect to sign in
    setFormData({
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    });
    
    navigateToPage('signin');
  };

  return (
    <div className="auth-page py-20 bg-dark">
      <div className="container mx-auto px-4">
        <div className="auth-form">
          <h2 className="text-3xl text-secondary text-center mb-8 text-shadow-neon">Sign Up</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group mb-6">
              <label htmlFor="signup-name" className="block text-white font-medium mb-2">Full Name</label>
              <input 
                type="text" 
                id="signup-name" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name" 
                className="w-full p-3 border border-gray rounded-md text-base transition-colors duration-300 focus:border-secondary focus:outline-none"
                required 
              />
            </div>
            
            <div className="form-group mb-6">
              <label htmlFor="signup-email" className="block text-white font-medium mb-2">Email</label>
              <input 
                type="email" 
                id="signup-email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email" 
                className="w-full p-3 border border-gray rounded-md text-base transition-colors duration-300 focus:border-secondary focus:outline-none"
                required 
              />
            </div>
            
            <div className="form-group mb-6">
              <label htmlFor="signup-password" className="block text-white font-medium mb-2">Password</label>
              <input 
                type="password" 
                id="signup-password" 
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password" 
                className="w-full p-3 border border-gray rounded-md text-base transition-colors duration-300 focus:border-secondary focus:outline-none"
                required 
              />
            </div>
            
            <div className="form-group mb-6">
              <label htmlFor="signup-confirm-password" className="block text-white font-medium mb-2">Confirm Password</label>
              <input 
                type="password" 
                id="signup-confirm-password" 
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password" 
                className="w-full p-3 border border-gray rounded-md text-base transition-colors duration-300 focus:border-secondary focus:outline-none"
                required 
              />
            </div>
            
            <button type="submit" className="btn w-full">Sign Up</button>
          </form>
          
          <div className="auth-link text-center mt-4">
            <p className="text-white">
              Already have an account?{' '}
              <a 
                href="#" 
                onClick={() => navigateToPage('signin')} 
                className="text-secondary no-underline font-medium hover:text-accent"
              >
                Sign In
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;