import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import PriceTrends from "./pages/PriceTrends";
import Prices from "./pages/Prices";
import Contact from "./pages/Contact";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import { useEffect } from "react";
import GoldenRiceAnimation from "./components/GoldenRiceAnimation"; // Background animation
import Logo from "./assets/logo.png"; // <-- place your uploaded logo here (rename file)

function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          const scrollTo =
            id === "footer"
              ? document.body.scrollHeight
              : element.offsetTop - 100;

          window.scrollTo({ top: scrollTo, behavior: "smooth" });
        }
      }, 100);
    }
  }, [location]);

  return null;
}

export default function App() {
  return (
    <div className="tw-relative tw-min-h-screen tw-flex tw-flex-col">
      {/* Background Animation */}
      <div className="tw-fixed tw-inset-0 -tw-z-10">
        <GoldenRiceAnimation />
      </div>

      {/* Centered Static Logo */}
            {/* Centered Static Logo */}
      <div className="tw-fixed tw-inset-0 tw-flex tw-items-center tw-justify-center -tw-z-10">
        <img
          src={Logo}
          alt="Company Logo"
          className="tw-w-72 tw-h-72 md:tw-w-[28rem] md:tw-h-[28rem] lg:tw-w-[34rem] lg:tw-h-[34rem] tw-opacity-90"
        />
      </div>


      {/* Foreground Content */}
      <div className="tw-flex tw-flex-col tw-min-h-screen tw-backdrop-blur-sm tw-bg-black/20 tw-text-white">
        <Navbar />
        <ScrollToHash />
        <main className="tw-flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/prices" element={<Prices />} />
            <Route path="/trends" element={<PriceTrends />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  );
}
