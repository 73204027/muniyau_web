import React, { useState, useEffect } from 'react';
import { api } from '../api/api';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';

export const AdminPanel = () => {
  const [logs, setLogs] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const { showToast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    cargarDatos();
  }, []);

  const authHeaders = { 'x-user-role': user?.rol_nombre, 'x-user-id': user?.id_usuario };

  const cargarDatos = async () => {
    try {
      const [resLogs, resUsuarios] = await Promise.all([
        api.get('admin/logs', authHeaders),
        api.get('admin/usuarios', authHeaders)
      ]);
      setLogs(resLogs);
      setUsuarios(resUsuarios);
    } catch (error) {
      showToast('Error de privilegios o conexión en el módulo Admin', 'danger');
    }
  };

  const toggleEstadoUsuario = async (idUsuario, estadoActual) => {
    const nuevoEstado = estadoActual === 1 ? 0 : 1;
    try {
      await api.post('admin/usuarios/toggle-estado', { idUsuario, estado: nuevoEstado }, authHeaders);
      showToast('Estado mutado exitosamente', 'success');
      cargarDatos();
    } catch (error) {
      showToast(error.message, 'danger');
    }
  };

  return (
    <div className="container-fluid px-4 mt-4">
      <h2 className="fw-bold mb-4 border-bottom border-dark pb-2">PANEL.</h2>
      
      <div className="row">
        <div className="col-lg-6 mb-4">
          <div className="card shadow-none border-dark rounded-0 h-100">
            <div className="card-header bg-dark text-white rounded-0 fw-bold">CONTROL DE ACCESO (USUARIOS)</div>
            <div className="card-body p-0 table-responsive" style={{ maxHeight: '400px' }}>
              <table className="table table-sm table-hover mb-0 align-middle">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Documento</th>
                    <th>Nombres / Razón Social</th>
                    <th>Estado</th>
                    <th>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {usuarios.map(u => (
                    <tr key={u.id_usuario}>
                      <td>{u.id_usuario}</td>
                      <td className="font-monospace">
                        <span className="badge bg-secondary me-2 rounded-0">{u.tipo_documento}</span>
                        {u.numero_documento}
                      </td>
                      <td>{u.nombres} {u.apellido_paterno ? u.apellido_paterno : ''}</td>
                      <td>
                        <span className={`badge rounded-0 ${u.estado === 1 ? 'bg-success' : 'bg-danger'}`}>
                          {u.estado === 1 ? 'ACTIVO' : 'BLOQUEADO'}
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-dark rounded-0" onClick={() => toggleEstadoUsuario(u.id_usuario, u.estado)}>
                          Conmutar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-lg-6 mb-4">
          <div className="card shadow-none border-dark rounded-0 h-100">
            <div className="card-header bg-dark text-white rounded-0 fw-bold d-flex justify-content-between">
              <span>REGISTRO DE EVENTOS (AUDITORÍA)</span>
              <span style={{ color: '#ff6600' }}>INMUTABLE</span>
            </div>
            <div className="card-body p-0 table-responsive" style={{ maxHeight: '400px' }}>
              <table className="table table-sm table-hover mb-0" style={{ fontSize: '0.85rem' }}>
                <thead className="table-light">
                  <tr>
                    <th>Fecha</th>
                    <th>Actor</th>
                    <th>IP</th>
                    <th>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.map(l => (
                    <tr key={l.id_log}>
                      <td>{new Date(l.fecha_registro).toLocaleString()}</td>
                      <td className="fw-bold">{l.usuario_nombre || 'SISTEMA'}</td>
                      <td className="font-monospace">{l.ip_origen}</td>
                      <td>{l.accion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};