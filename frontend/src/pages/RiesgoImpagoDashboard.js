import React, { useState, useEffect } from 'react';
import { api } from '../api/api';
import { useToast } from '../context/ToastContext';

export const RiesgoImpagoDashboard = () => {
  const [deudores, setDeudores] = useState([]);
  const [stats, setStats] = useState(null);
  const { showToast } = useToast();

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const [resStats, resRiesgo] = await Promise.all([
        api.get('tributaria/dashboard/estadisticas'),
        api.get('tributaria/dashboard/riesgo-impago?limite=15')
      ]);
      setStats(resStats);
      setDeudores(resRiesgo);
    } catch (error) {
      showToast('Error al cargar métricas del backend', 'danger');
    }
  };

  return (
    <div className="container-fluid px-4 mt-4">
      <h2 className="fw-bold mb-4 border-bottom border-dark pb-2">INTELIGENCIA TRIBUTARIA</h2>
      
      {stats && (
        <div className="row mb-4">
          <div className="col-md-3">
            <div className="card rounded-0 border-dark bg-dark text-white p-3">
              <span className="small text-uppercase">Deuda Pendiente Global</span>
              <h3 className="fw-bold mb-0 text-warning">S/ {stats.total_pendiente}</h3>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card rounded-0 border-dark bg-white p-3">
              <span className="small text-uppercase fw-bold">Recaudación Lograda</span>
              <h3 className="fw-bold mb-0" style={{ color: '#ff6600' }}>S/ {stats.total_recaudado}</h3>
            </div>
          </div>
        </div>
      )}

      <div className="card border-dark rounded-0 shadow-none">
        <div className="card-header bg-dark text-white rounded-0">
          <h6 className="mb-0 fw-bold">DEUDAS</h6>
        </div>
        <div className="table-responsive">
          <table className="table table-hover table-bordered border-dark mb-0 align-middle">
            <thead className="table-dark">
              <tr>
                <th>Contribuyente</th>
                <th>DNI</th>
                <th>Tributo</th>
                <th>Deuda (S/)</th>
                <th>Probabilidad ML</th>
                <th>Alerta</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {deudores.map((d) => (
                <tr key={d.id_deuda}>
                  <td className="fw-semibold">{d.contribuyente}</td>
                  <td>{d.dni}</td>
                  <td>{d.tributo_municipal}</td>
                  <td className="fw-bold">S/ {d.monto_total}</td>
                  <td className="fw-bold" style={{ color: parseFloat(d.probabilidad_impago_ml) > 0.7 ? 'red' : 'black' }}>
                    {(d.probabilidad_impago_ml * 100).toFixed(2)}%
                  </td>
                  <td>
                    {parseFloat(d.probabilidad_impago_ml) > 0.7 ? (
                      <span className="badge rounded-0" style={{ backgroundColor: '#ff6600' }}>CRÍTICO</span>
                    ) : (
                      <span className="badge bg-secondary rounded-0">MODERADO</span>
                    )}
                  </td>
                </tr>
              ))}
              {deudores.length === 0 && <tr><td colSpan="6" className="text-center p-3">Sin datos predictivos</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};