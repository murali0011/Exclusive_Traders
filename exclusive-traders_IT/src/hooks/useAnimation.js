import { useEffect } from 'react';
import { gsap } from 'gsap';

const useAnimation = () => {
  useEffect(() => {
    // Hero content animation
    gsap.from(".hero-content", { duration: 1.5, y: 50, opacity: 0, ease: "power3.out" });
    
    // Service cards animation
    gsap.from(".service-card", { 
      duration: 1, 
      stagger: 0.2, 
      y: 50, 
      opacity: 0, 
      ease: "power3.out", 
      scrollTrigger: {
        trigger: ".services",
        start: "top 80%",
      }
    });
  }, []);
};

export default useAnimation;