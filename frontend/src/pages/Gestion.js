import React from 'react';

export const Gestion = () => {
  return (
    <div className="container mt-5 mb-5" style={{ maxWidth: '900px' }}>
      <div className="card shadow-none border border-dark rounded-0">
        <div className="card-header bg-dark text-white rounded-0 py-3">
          <h4 className="mb-0 fw-bold" style={{ color: '#ff6600' }}>GESTIÓN MUNICIPAL 2023 - 2026</h4>
        </div>
        <img 
          src="/assets/img/gestion.jpg" 
          alt="Fachada de la Municipalidad Provincial de Yauyos" 
          className="card-img-top rounded-0 border-bottom border-dark" 
          style={{ maxHeight: '350px', objectFit: 'cover' }} 
        />
        <div className="card-body p-5 bg-white text-dark">
          <h3 className="fw-bold mb-4">Un Gobierno de Puertas Abiertas</h3>
          <p style={{ textAlign: 'justify' }}>
            La actual gestión edil de la Municipalidad Provincial de Yauyos opera bajo un enfoque gerencial por resultados. Nuestro Plan de Desarrollo Local Concertado (PDLC) se articula en torno al cierre de brechas de infraestructura vial, optimización del presupuesto participativo y la modernización del aparato administrativo.
          </p>
          
          <div className="row mt-5">
            <div className="col-md-6 mb-4">
              <div className="p-4 bg-light border border-dark h-100">
                <h5 className="fw-bold border-bottom border-dark pb-2" style={{ color: '#ff6600' }}>Visión</h5>
                <p className="small mb-0 mt-3" style={{ textAlign: 'justify' }}>
                  Hacer de Yauyos una provincia líder en la región Lima, reconocida por su competitividad agro-turística, con una población que goza de alta calidad de vida, en un territorio seguro, ordenado y en armonía con su medio ambiente.
                </p>
              </div>
            </div>
            <div className="col-md-6 mb-4">
              <div className="p-4 bg-dark text-white border border-dark h-100">
                <h5 className="fw-bold border-bottom border-secondary pb-2" style={{ color: '#ff6600' }}>Misión</h5>
                <p className="small mb-0 mt-3" style={{ textAlign: 'justify' }}>
                  Brindar servicios públicos eficientes y de calidad, promoviendo el desarrollo integral y sostenible de la provincia a través de una gestión transparente, participativa e innovadora, priorizando la atención a poblaciones vulnerables.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};