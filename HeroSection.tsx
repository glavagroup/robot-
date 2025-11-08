import React from 'react';

// Add this declaration for the custom <model-viewer> element to work with TypeScript/JSX
// FIX: Explicitly extend React.JSX.IntrinsicElements to prevent overwriting base HTML element types. This resolves errors where standard JSX elements like `div` were not recognized.
declare global {
  namespace JSX {
    interface IntrinsicElements extends React.JSX.IntrinsicElements {
      'model-viewer': any;
    }
  }
}

const HeroSection: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
      <model-viewer
        src="https://modelviewer.dev/shared-assets/models/RobotExpressive.glb"
        alt="A 3D model of a robot breakdancing"
        animation-name="Dance"
        auto-rotate
        autoplay
        shadow-intensity="1"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'transparent',
        }}
      ></model-viewer>
      
      <div className="absolute top-0 left-0 w-full h-full bg-brand-blue opacity-70"></div>

      <div className="relative z-10 px-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-brand-gold mb-4 leading-tight animate-fade-in-down">
          Your Global Partner in Premium Imports
        </h1>
        <p className="text-lg md:text-2xl text-brand-ivory max-w-3xl mx-auto mb-8 animate-fade-in-up">
          We specialize in sourcing and delivering exclusive cars and high-value assets to clients worldwide.
        </p>
        <a 
          href="#cars" 
          className="bg-brand-gold text-brand-blue font-bold py-3 px-8 rounded-full hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105 inline-block animate-fade-in-up"
        >
          Explore Inventory
        </a>
      </div>
    </section>
  );
};

export default HeroSection;