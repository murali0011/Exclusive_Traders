import { useRef, useEffect } from 'react';
import useGlobe from '../hooks/useGlobe';
import * as THREE from 'three';

const Hero = () => {
  const canvasRef = useRef();
  const labelRef = useRef();
  const { sceneRef, cameraRef, markersRef } = useGlobe(canvasRef);

  useEffect(() => {
    if (!sceneRef.current || !cameraRef.current || !markersRef.current.length) return;

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onMouseMove = (event) => {
      if (!canvasRef.current || !labelRef.current) return;
      
      const rect = canvasRef.current.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      
      raycaster.setFromCamera(mouse, cameraRef.current);
      const intersects = raycaster.intersectObjects(markersRef.current);
      
      if (intersects.length > 0) {
        labelRef.current.style.display = "block";
        labelRef.current.style.left = event.clientX + 10 + "px";
        labelRef.current.style.top = event.clientY + 10 + "px";
        labelRef.current.textContent = intersects[0].object.userData.name;
      } else {
        labelRef.current.style.display = "none";
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [sceneRef, cameraRef, markersRef]);

  return (
    <section className="hero relative overflow-hidden text-white py-24 text-center h-screen flex items-center justify-center">
      <video 
        className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto transform -translate-x-1/2 -translate-y-1/2 z-0 object-cover" 
        autoPlay 
        loop 
        muted 
        playsInline
      >
        <source src="https://assets.mixkit.co/videos/preview/mixkit-global-logistics-network-abstract-45878-small.mp4" type="video/mp4" />
      </video>
      
      <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full z-10 opacity-70"></canvas>
      
      <div className="hero-overlay absolute top-0 left-0 w-full h-full bg-gradient-to-br from-dark/70 to-secondary/30 z-20"></div>
      
      <div ref={labelRef} className="label absolute text-secondary text-base font-bold pointer-events-none hidden z-30 text-shadow-neon"></div>
      
      <div className="container relative z-30 hero-content">
        <h1 className="text-5xl font-bold mb-4 text-shadow-neon">
          Revolutionizing Global Supply Chains with Futuristic Solutions
        </h1>
        <p className="text-xl max-w-3xl mx-auto mb-8">
          Exclusive Traders delivers cutting-edge import/export and warehousing services, powered by AI and blockchain for unparalleled efficiency and transparency across the UK and globally.
        </p>
        <a href="#services" className="btn">
          Discover Our Innovations
        </a>
      </div>
    </section>
  );
};

export default Hero;