import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { api } from '../api/api';

export const Login = () => {
  const [credenciales, setCredenciales] = useState({ correo: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!credenciales.correo || !credenciales.password) {
      return showToast('Complete todos los campos', 'danger');
    }

    setLoading(true);
    try {
      // Llamada real al endpoint del backend
      const response = await api.post('usuarios/login', {
        correo: credenciales.correo.trim(),
        password: credenciales.password
      });

      // Se guarda la sesión persistente a través del contexto
      login(response);
      
      showToast(`Bienvenido/a, ${response.nombres}. Sesión iniciada.`, 'success');
      navigate('/');
    } catch (error) {
      // api.js arroja el texto del error enviado por el backend
      showToast(`Acceso denegado: ${error.message || 'Credenciales inválidas'}`, 'danger');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card rounded-0 border-dark shadow-none" style={{ width: '400px' }}>
        <div className="card-header bg-dark text-white rounded-0 fw-bold text-center">
          ACCESO AL SISTEMA
        </div>
        <div className="card-body p-4 bg-white">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="fw-bold small">Correo Electrónico</label>
              <input type="email" className="form-control rounded-0 border-dark" 
                value={credenciales.correo} 
                onChange={(e) => setCredenciales({...credenciales, correo: e.target.value})} />
            </div>
            <div className="mb-4">
              <label className="fw-bold small">Contraseña</label>
              <input type="password" className="form-control rounded-0 border-dark" 
                value={credenciales.password} 
                onChange={(e) => setCredenciales({...credenciales, password: e.target.value})} />
            </div>
            <button type="submit" className="btn w-100 fw-bold rounded-0 mb-3" style={{ backgroundColor: '#ff6600', color: '#fff' }} disabled={loading}>
              {loading ? 'VERIFICANDO...' : 'INICIAR SESIÓN'}
            </button>
            <div className="text-center small">
              ¿No tienes cuenta? <Link to="/registro" className="text-dark fw-bold">Regístrate aquí</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};