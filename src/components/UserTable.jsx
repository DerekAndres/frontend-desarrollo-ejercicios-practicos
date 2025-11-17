function UserTable({ usuarios, loading, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>NOMBRE</th>
              <th>EMAIL</th>
              <th>ROL</th>
              <th>ACTIVO</th>
              <th>ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan="5" className="loading">
                Cargando usuarios...
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    )
  }

  if (usuarios.length === 0) {
    return (
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>NOMBRE</th>
              <th>EMAIL</th>
              <th>ROL</th>
              <th>ACTIVO</th>
              <th>ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan="5" className="empty-state">
                <div>
                  <h3>No hay usuarios registrados</h3>
                  <p>Comienza agregando un nuevo usuario</p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    )
  }

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>NOMBRE</th>
            <th>EMAIL</th>
            <th>ROL</th>
            <th>ACTIVO</th>
            <th>ACCIONES</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((usuario) => (
            <tr key={usuario._id}>
              <td>{usuario.nombre}</td>
              <td>{usuario.email}</td>
              <td>
                <span className="rol-badge">{usuario.rol}</span>
              </td>
              <td>
                {usuario.activo && <span className="activo-check">✓</span>}
              </td>
              <td>
                <button
                  className="action-btn edit"
                  onClick={() => onEdit(usuario._id)}
                  title="Editar"
                >
                  ✏️
                </button>
                <button
                  className="action-btn delete"
                  onClick={() => onDelete(usuario._id)}
                  title="Eliminar"
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default UserTable
