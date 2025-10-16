import React from 'react';
import '../index.css';

const SplashScreen: React.FC = () => {
  return (
    <div className="splash-screen">
      <img src="/icons/logo-base.png" alt="Logo" className="splash-logo" />
      <h1>KEGL</h1>
      <p>Cargando...</p>
    </div>
  );
};

export default SplashScreen;