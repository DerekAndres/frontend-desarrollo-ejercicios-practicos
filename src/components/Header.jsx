function Header({ dbStatus }) {
  const isConnected = dbStatus === 'connected'
  
  return (
    <header>
      <h1 className="logo">Gestión de Usuarios</h1>
      <div className="db-status">
        <span className={`status-indicator ${isConnected ? 'connected' : 'disconnected'}`}></span>
        <span className="status-text">DB: {dbStatus}</span>
      </div>
    </header>
  )
}

export default Header
