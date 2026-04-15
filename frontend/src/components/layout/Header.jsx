export default function Header({ user, isConnected, onLogin, onLogout }) {
  return (
    <header className="topbar glass-card">
      <div>
        <p className="eyebrow">Solar Grid / Real-Time Ops</p>
        <h1>Dashboard de Monitoreo de Energía IoT</h1>
      </div>

      <div className="topbar-actions">
        <div className={`socket-pill ${isConnected ? 'online' : 'offline'}`}>
          <span className="dot" />
          {isConnected ? 'Socket conectado' : 'Socket desconectado'}
        </div>

        {user ? (
          <div className="user-box">
            <span>{user.name || user.email}</span>
            <button className="btn btn-secondary" onClick={onLogout}>
              Cerrar sesión
            </button>
          </div>
        ) : (
          <button className="btn btn-primary" onClick={onLogin}>
            Iniciar con Auth0
          </button>
        )}
      </div>
    </header>
  );
}
