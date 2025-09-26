import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Industries from './components/Industries';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import QuoteRequest from './components/QuoteRequest';
import CTA from './components/CTA';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import LiveChat from './components/LiveChat';
import ProductPage from './components/ProductPage';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import useAnimation from './hooks/useAnimation';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentIndustry, setCurrentIndustry] = useState('');
  
  useAnimation();

  const navigateToPage = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSection = (sectionId) => {
    setCurrentPage('home');
    setTimeout(() => {
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const showIndustryProducts = (industry) => {
    setCurrentIndustry(industry);
    setCurrentPage('products');
  };

  const goBackToIndustries = () => {
    setCurrentPage('home');
    setTimeout(() => {
      navigateToSection('industries');
    }, 100);
  };

  return (
    <div className="App">
      <Header 
        navigateToPage={navigateToPage} 
        navigateToSection={navigateToSection} 
      />
      
      <main>
        {currentPage === 'home' && (
          <>
            <Hero />
            <Services />
            <About />
            <Industries showIndustryProducts={showIndustryProducts} />
            <Stats />
            <Testimonials />
            <QuoteRequest />
            <CTA navigateToSection={navigateToSection} />
            <Newsletter />
          </>
        )}
        
        {currentPage === 'products' && (
          <ProductPage 
            industry={currentIndustry} 
            goBack={goBackToIndustries} 
          />
        )}
        
        {currentPage === 'signin' && (
          <SignIn navigateToPage={navigateToPage} />
        )}
        
        {currentPage === 'signup' && (
          <SignUp navigateToPage={navigateToPage} />
        )}
      </main>
      
      <Footer navigateToSection={navigateToSection} />
      <LiveChat />
    </div>
  );
}

export default App;