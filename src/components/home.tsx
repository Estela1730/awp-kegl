import React from 'react';
import '../index.css';

const Home: React.FC = () => {
  return (
    <div className="home-container">
      <header className="home-header">
        <h2>Bienvenido a KEGL</h2>
      </header>

      <main className="home-main">
        <div className="icon-grid">
          <div className="icon-card">
            <img src="/icons/home.png" alt="Inicio" />
            <span>Inicio</span>
          </div>

          <div className="icon-card">
            <img src="/icons/search.png" alt="Buscar" />
            <span>Búsqueda</span>
          </div>

          <div className="icon-card">
            <img src="/icons/notification.png" alt="Notificaciones" />
            <span>Notificaciones</span>
          </div>

          <div className="icon-card">
            <img src="/icons/settings.png" alt="Configuración" />
            <span>Configuración</span>
          </div>

          <div className="icon-card">
            <img src="/icons/profile.png" alt="Perfil" />
            <span>Perfil</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;