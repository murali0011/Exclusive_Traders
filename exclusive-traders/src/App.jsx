import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Industries from './components/Industries';
import QuoteRequest from './components/QuoteRequest';
import CTA from './components/CTA';
import Footer from './components/Footer';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import useAnimation from './hooks/useAnimation';
import Products from './components/Products';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentIndustry, setCurrentIndustry] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isMounted, setIsMounted] = useState(false);

  useAnimation();

  useEffect(() => {
    setIsMounted(true);

    const handlePopState = () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      setCurrentPage(hash);
    };
    window.addEventListener('popstate', handlePopState);

    const hash = window.location.hash.replace('#', '') || 'home';
    setCurrentPage(hash);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  useEffect(() => {
    // Reset search term when leaving products page
    if (currentPage !== 'products') {
      setSearchTerm('');
    }
  }, [currentPage]);

  const navigateToPage = (page) => {
    console.log('Navigating to:', page);
    setCurrentPage(page);
    window.history.pushState({}, '', `#${page}`);
    // Scroll to top for all page navigations
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSection = (sectionId) => {
    setCurrentPage('home');
    window.history.pushState({}, '', '#home');
    setTimeout(() => {
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      } else {
        console.warn(`Section with ID ${sectionId} not found`);
      }
    }, 100);
  };

  const showIndustryProducts = (industry) => {
    setCurrentIndustry(industry);
    setCurrentPage('products');
    setSearchTerm(''); // Reset search term when navigating to products
    window.history.pushState({}, '', '#products');
    // Scroll to top immediately
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBackToIndustries = () => {
    setCurrentPage('home');
    setSearchTerm(''); // Reset search term when going back
    window.history.pushState({}, '', '#home');
    setTimeout(() => {
      navigateToSection('industries');
    }, 100);
  };

  const handleSearchChange = (term) => {
    setSearchTerm(term);
  };

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <div className="text-secondary text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="App">
      <Header 
        navigateToPage={navigateToPage} 
        navigateToSection={navigateToSection}
        currentPage={currentPage}
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
      />
      <main>
        {currentPage === 'home' && (
          <>
            <Hero />
            <Services />
            <About />
            <Industries showIndustryProducts={showIndustryProducts} />
            <QuoteRequest />
            <CTA navigateToSection={navigateToSection} />
          </>
        )}

        {currentPage === 'products' && (
          <Products
            industry={currentIndustry}
            goBackToIndustries={goBackToIndustries}
            searchTerm={searchTerm}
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
    </div>
  );
}

export default App;