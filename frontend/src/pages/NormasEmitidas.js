import React from 'react';

export const NormasEmitidas = () => {
  return (
    <div className="container mt-5 mb-5" style={{ maxWidth: '900px' }}>
      <div className="card shadow-none border border-dark rounded-0">
        <div className="card-header bg-dark text-white rounded-0 py-3 d-flex justify-content-between align-items-center">
          <h4 className="mb-0 fw-bold" style={{ color: '#ff6600' }}>NORMAS MUNICIPALES EMITIDAS</h4>
          <span className="badge bg-light text-dark rounded-0">Actualizado: 2026</span>
        </div>
        <img 
          src="/assets/img/sesion-concejo.jpg" 
          alt="Sesión del Concejo Provincial de Yauyos" 
          className="card-img-top rounded-0 border-bottom border-dark" 
          style={{ maxHeight: '250px', objectFit: 'cover' }} 
        />
        <div className="card-body p-4 bg-white text-dark">
          <p className="mb-4 small" style={{ textAlign: 'justify' }}>
            Conforme a la Ley Orgánica de Municipalidades (Ley N° 27972), el Concejo Provincial y la Alcaldía emiten ordenanzas, acuerdos, decretos y resoluciones para normar, regular y administrar los bienes y servicios de la ciudad. El siguiente archivo digital es de carácter público.
          </p>

          <div className="table-responsive">
            <table className="table table-hover table-bordered border-dark mb-0 align-middle">
              <thead className="table-dark text-center">
                <tr>
                  <th style={{ width: '15%' }}>Disposición</th>
                  <th style={{ width: '15%' }}>Número</th>
                  <th style={{ width: '15%' }}>Fecha</th>
                  <th style={{ width: '45%' }}>Asunto / Sumilla</th>
                  <th style={{ width: '10%' }}>PDF</th>
                </tr>
              </thead>
              <tbody className="bg-light small">
                <tr>
                  <td className="fw-bold">Ordenanza Municipal</td>
                  <td className="text-center">OM-012-2026</td>
                  <td className="text-center font-monospace">15/05/2026</td>
                  <td>Aprueba el régimen de amnistía tributaria y no tributaria "Yauyos Paga Puntual".</td>
                  <td className="text-center"><button className="btn btn-sm btn-outline-danger rounded-0 border-2 fw-bold">Ver</button></td>
                </tr>
                <tr>
                  <td className="fw-bold">Decreto de Alcaldía</td>
                  <td className="text-center">DA-008-2026</td>
                  <td className="text-center font-monospace">02/04/2026</td>
                  <td>Convoca a Cabildo Abierto para la rendición de cuentas del Año Fiscal 2025.</td>
                  <td className="text-center"><button className="btn btn-sm btn-outline-danger rounded-0 border-2 fw-bold">Ver</button></td>
                </tr>
                <tr>
                  <td className="fw-bold">Acuerdo de Concejo</td>
                  <td className="text-center">AC-045-2026</td>
                  <td className="text-center font-monospace">18/03/2026</td>
                  <td>Declara de interés provincial la preservación de andenerías y rutas pre-incas de la cuenca alta.</td>
                  <td className="text-center"><button className="btn btn-sm btn-outline-danger rounded-0 border-2 fw-bold">Ver</button></td>
                </tr>
                <tr>
                  <td className="fw-bold">Ordenanza Municipal</td>
                  <td className="text-center">OM-005-2026</td>
                  <td className="text-center font-monospace">10/02/2026</td>
                  <td>Reglamenta el comercio ambulatorio y mercados de abastos en el Cercado de Yauyos.</td>
                  <td className="text-center"><button className="btn btn-sm btn-outline-danger rounded-0 border-2 fw-bold">Ver</button></td>
                </tr>
                <tr>
                  <td className="fw-bold">Resolución de Alcaldía</td>
                  <td className="text-center">RA-112-2026</td>
                  <td className="text-center font-monospace">05/01/2026</td>
                  <td>Designa al nuevo Subgerente de Tecnologías de la Información e Innovación Digital.</td>
                  <td className="text-center"><button className="btn btn-sm btn-outline-danger rounded-0 border-2 fw-bold">Ver</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};