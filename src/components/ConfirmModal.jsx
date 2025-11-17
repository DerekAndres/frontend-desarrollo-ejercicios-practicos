function ConfirmModal({ onClose, onConfirm }) {
  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content modal-small" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Confirmar eliminación</h3>
          <span className="close-confirm" onClick={onClose}>&times;</span>
        </div>
        
        <p>¿Está seguro que desea eliminar este usuario?</p>
        
        <div className="modal-footer">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Cancelar
          </button>
          <button type="button" className="btn-danger" onClick={onConfirm}>
            Eliminar
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal
