import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import UserTable from './components/UserTable'
import UserModal from './components/UserModal'
import ConfirmModal from './components/ConfirmModal'
import Footer from './components/Footer'

const API_URL = '/api'

function App() {
  const [usuarios, setUsuarios] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [showConfirmModal, setShowConfirmModal] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [userToDelete, setUserToDelete] = useState(null)
  const [dbStatus, setDbStatus] = useState('disconnected')

  useEffect(() => {
    cargarUsuarios()
    verificarConexionDB()
    
    const interval = setInterval(cargarUsuarios, 30000)
    return () => clearInterval(interval)
  }, [])

  const verificarConexionDB = async () => {
    try {
      const response = await fetch('/health')
      const data = await response.json()
      setDbStatus(data.dbState)
    } catch (error) {
      console.error('Error al verificar conexión DB:', error)
      setDbStatus('disconnected')
    }
  }

  const cargarUsuarios = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_URL}/usuarios`)
      
      if (!response.ok) {
        throw new Error('Error al cargar usuarios')
      }
      
      const data = await response.json()
      setUsuarios(data)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const abrirModalNuevo = () => {
    setEditingUser(null)
    setShowModal(true)
  }

  const abrirModalEditar = async (id) => {
    try {
      const response = await fetch(`${API_URL}/usuarios/${id}`)
      
      if (!response.ok) {
        throw new Error('Error al cargar usuario')
      }
      
      const usuario = await response.json()
      setEditingUser(usuario)
      setShowModal(true)
    } catch (error) {
      console.error('Error:', error)
      alert('Error al cargar el usuario')
    }
  }

  const abrirModalEliminar = (id) => {
    setUserToDelete(id)
    setShowConfirmModal(true)
  }

  const guardarUsuario = async (formData) => {
    try {
      let response
      
      if (editingUser) {
        response = await fetch(`${API_URL}/usuarios/${editingUser._id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        })
      } else {
        response = await fetch(`${API_URL}/usuarios`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        })
      }
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'Error al guardar usuario')
      }
      
      setShowModal(false)
      setEditingUser(null)
      cargarUsuarios()
      
    } catch (error) {
      console.error('Error:', error)
      alert(error.message)
      throw error
    }
  }

  const confirmarEliminar = async () => {
    if (!userToDelete) return
    
    try {
      const response = await fetch(`${API_URL}/usuarios/${userToDelete}`, {
        method: 'DELETE'
      })
      
      if (!response.ok) {
        throw new Error('Error al eliminar usuario')
      }
      
      setShowConfirmModal(false)
      setUserToDelete(null)
      cargarUsuarios()
      
    } catch (error) {
      console.error('Error:', error)
      alert('Error al eliminar el usuario')
    }
  }

  return (
    <div className="container">
      <Header dbStatus={dbStatus} />
      
      <nav className="tabs">
        <button className="tab-btn active">Usuarios</button>
        <button className="tab-btn">Personas</button>
      </nav>

      <main className="content">
        <div className="card">
          <div className="card-header">
            <h2>Usuarios</h2>
            <button className="btn-primary" onClick={abrirModalNuevo}>
              + Nuevo Usuario
            </button>
          </div>

          <UserTable 
            usuarios={usuarios}
            loading={loading}
            onEdit={abrirModalEditar}
            onDelete={abrirModalEliminar}
          />
        </div>
      </main>

      {showModal && (
        <UserModal
          user={editingUser}
          onClose={() => {
            setShowModal(false)
            setEditingUser(null)
          }}
          onSave={guardarUsuario}
        />
      )}

      {showConfirmModal && (
        <ConfirmModal
          onClose={() => {
            setShowConfirmModal(false)
            setUserToDelete(null)
          }}
          onConfirm={confirmarEliminar}
        />
      )}

      <Footer />
    </div>
  )
}

export default App
