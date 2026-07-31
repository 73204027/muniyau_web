import React, { useState, useEffect } from 'react';
import { api } from '../api/api';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';

export const BandejaFuncionario = () => {
  const [tramites, setTramites] = useState([]);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    if (user?.id_area) cargarBandeja();
  }, [user]);

  const cargarBandeja = async () => {
    try {
      const data = await api.get('operaciones/bandeja', { 'x-area-id': user.id_area });
      setTramites(data);
    } catch (error) {
      showToast('Error al obtener la carga de trabajo del área', 'danger');
    }
  };

  const actualizarEstado = async (idTramite, nuevoEstado, idCiudadano) => {
    setLoading(true);
    try {
      await api.post('operaciones/bandeja/actualizar', {
        idTramite,
        nuevoEstado,
        idUsuarioCiudadano: idCiudadano
      });
      showToast(`Trámite ${idTramite} actualizado a ${nuevoEstado}`, 'success');
      cargarBandeja();
    } catch (error) {
      showToast(`Error de transición: ${error.message}`, 'danger');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid px-4 mt-4">
      <h2 className="fw-bold mb-4 border-bottom border-dark pb-2">BANDEJA DE ENTRADA <span style={{ color: '#ff6600' }}>[ÁREA {user?.id_area}]</span></h2>
      <div className="card shadow-none border-dark rounded-0">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-dark">
              <tr>
                <th>Ticket</th>
                <th>Administrado</th>
                <th>Trámite</th>
                <th>Prioridad ML</th>
                <th>Estado Actual</th>
                <th>Acciones Operativas</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {tramites.map((t) => (
                <tr key={t.id_tramite}>
                  <td className="fw-bold">{t.codigo_seguimiento}</td>
                  <td>{t.ciudadano} <br/><small className="text-muted">Doc: {t.numero_documento}</small></td>
                  <td>{t.nombre_tramite}</td>
                  <td>
                    <span className="badge rounded-0" style={{ backgroundColor: parseFloat(t.prioridad_ml) > 0.7 ? '#ff6600' : '#6c757d' }}>
                      {t.prioridad_ml ? (t.prioridad_ml * 100).toFixed(1) + '%' : 'N/A'}
                    </span>
                  </td>
                  <td className="fw-bold">{t.estado_actual}</td>
                  <td>
                    <select 
                      className="form-select form-select-sm rounded-0 border-dark" 
                      disabled={loading || t.estado_actual === 'FINALIZADO'}
                      value={t.estado_actual}
                      onChange={(e) => actualizarEstado(t.id_tramite, e.target.value, t.id_usuario_solicitante)}
                    >
                      <option value="PENDIENTE">PENDIENTE</option>
                      <option value="EN_REVISION">EN REVISIÓN</option>
                      <option value="OBSERVADO">OBSERVADO</option>
                      <option value="RECHAZADO">RECHAZADO</option>
                      <option value="FINALIZADO">FINALIZAR</option>
                    </select>
                  </td>
                </tr>
              ))}
              {tramites.length === 0 && <tr><td colSpan="6" className="text-center p-3">Bandeja vacía. No hay operaciones pendientes.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};