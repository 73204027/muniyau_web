import React from 'react';

export const PortalTransparencia = () => {
  return (
    <div className="container mt-5">
      <h2 className="fw-bold mb-4 border-bottom border-dark pb-2">PORTAL DE TRANSPARENCIA ESTÁNDAR (PTE)</h2>
      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card border-dark rounded-0 shadow-none h-100">
            <div className="card-header bg-dark text-white rounded-0 fw-bold">
              PRESUPUESTOS Y EJECUCIÓN
            </div>
            <div className="card-body bg-white">
              <h1 className="fw-bold" style={{ color: '#ff6600' }}>S/ 12,540,000.00</h1>
              <p className="text-muted mb-4">Presupuesto Institucional Modificado (PIM) - Año Fiscal Actual</p>
              
              <ul className="list-group list-group-flush rounded-0 border border-dark">
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  Obras Públicas
                  <span className="badge bg-dark rounded-0">45%</span>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  Seguridad Ciudadana
                  <span className="badge bg-dark rounded-0">30%</span>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  Gestión Administrativa
                  <span className="badge bg-dark rounded-0">25%</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="card border-dark rounded-0 shadow-none h-100">
            <div className="card-header bg-dark text-white rounded-0 fw-bold">
              CONTRATACIONES Y PERSONAL
            </div>
            <div className="card-body bg-white">
              <div className="mb-3">
                <span className="fw-bold d-block">Total Empleados Activos:</span>
                <span className="fs-4">245 Servidores Públicos</span>
              </div>
              <div className="mb-3">
                <span className="fw-bold d-block">Últimas Licitaciones Adjudicadas:</span>
                <table className="table table-sm border-dark mt-2">
                  <tbody>
                    <tr><td>LP-001-2026</td><td>Mantenimiento Vías Centrales</td></tr>
                    <tr><td>LP-002-2026</td><td>Adquisición Flota Serenazgo</td></tr>
                    <tr><td>CP-005-2026</td><td>Consultoría Transformación Digital</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};