import React, { useEffect, useState } from 'react';
import './index.css';
import OfflineForm from './components/OfflineForm';
import OfflineList from './components/OfflineList';
import OfflineIndicator from './components/OfflineIndicator';
import { subscribeUserToPush } from './pushSubscription';
import { sendTestNotification } from './sendPushNotification'; 

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  // Simular carga del Splash Screen
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Solicitar permiso y suscribirse a Push al cargar la app
  useEffect(() => {
    if ('Notification' in window && 'serviceWorker' in navigator) {
      Notification.requestPermission().then((permission) => {
        console.log(' Permiso de notificaciones:', permission);
        if (permission === 'granted') {
          subscribeUserToPush();
        }
      });
    } else {
      console.warn('Este navegador no soporta notificaciones push.');
    }
  }, []);

  if (loading) {
    return (
      <div className="splash-screen">
        <img src="/icons/logo-base.png" alt="Logo AWP KEGL" className="splash-logo" />
        <h1 className="splash-text">Cargando AWP KEGL...</h1>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <OfflineIndicator />

      {/* Header */}
      <header className="app-header">
        <img src="/icons/logo-base.png" alt="Logo pequeño" className="header-logo" />
        <h1 className="header-title">AWP KEGL</h1>
      </header>

      {/* Main */}
      <main className="app-main">
        <p>Bienvenido a tu Progressive Web App desarrollada.</p>
        <p>Esta App utiliza un Splash Screen.</p>

        <div className="icon-bar">
          <img src="/icons/icon-26.png" alt="Inicio" title="Inicio" />
          <img src="/icons/icon-128.png" alt="Buscar" title="Buscar" />
          <img src="/icons/icon-612.png" alt="Notificaciones" title="Notificaciones" />
          <img src="/icons/icon-73.png" alt="Configuración" title="Configuración" />
          <img src="/icons/icon-193.png" alt="Perfil" title="Perfil" />
        </div>

        {/* Formulario offline */}
        <section className="offline-section">
          <h2>Formulario Offline</h2>
          <OfflineForm />
        </section>

        {/* Lista de registros */}
        <section className="offline-section">
          <h2>Registros Guardados</h2>
          <OfflineList />
        </section>

        {/* Botones para Push */}
        <section
          className="offline-section"
          style={{ marginTop: '20px', textAlign: 'center' }}
        >
          <h2>Probar Notificaciones Push</h2>
          <button
            onClick={subscribeUserToPush}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              cursor: 'pointer',
              backgroundColor: '#007bff',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              marginTop: '10px',
              marginRight: '10px'
            }}
          >
            Suscribirse manualmente
          </button>

          <button
            onClick={sendTestNotification} 
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              cursor: 'pointer',
              backgroundColor: '#28a745',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              marginTop: '10px'
            }}
          >
            Enviar Notificación de Prueba
          </button>
        </section>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <small>&copy; 2025 AWP KEGL</small>
      </footer>
    </div>
  );
};

export default App;
