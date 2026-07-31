import React from 'react';

export const Premios = () => {
  return (
    <div className="container mt-5 mb-5" style={{ maxWidth: '900px' }}>
      <div className="card shadow-none border border-dark rounded-0">
        <div className="card-header bg-dark text-white rounded-0 py-3">
          <h4 className="mb-0 fw-bold" style={{ color: '#ff6600' }}>RECONOCIMIENTOS Y PREMIOS INSTITUCIONALES</h4>
        </div>
        <img 
          src="/assets/img/premios.jpg" 
          alt="Ceremonia de Premiación de la Gestión Pública" 
          className="card-img-top rounded-0 border-bottom border-dark" 
          style={{ maxHeight: '350px', objectFit: 'cover' }} 
        />
        <div className="card-body p-5 bg-white text-dark">
          <p className="lead mb-5" style={{ textAlign: 'justify' }}>
            El esfuerzo constante de nuestros funcionarios y regidores ha posicionado a la Municipalidad Provincial de Yauyos como un referente de excelencia en la administración pública a nivel nacional y regional.
          </p>

          <div className="list-group rounded-0">
            <div className="list-group-item list-group-item-action p-4 border-dark mb-3">
              <div className="d-flex w-100 justify-content-between border-bottom border-dark pb-2 mb-2">
                <h5 className="mb-1 fw-bold">Premio a las Buenas Prácticas en Gestión Pública 2025</h5>
                <small className="fw-bold" style={{ color: '#ff6600' }}>Ciudadanos al Día (CAD)</small>
              </div>
              <p className="mb-1 small">
                Galardón obtenido en la categoría "Simplificación de Trámites" por la implementación exitosa de la plataforma MUNIYAU, reduciendo los tiempos de espera de 45 días a 48 horas mediante modelos de Inteligencia Artificial para ciudadanos rurales.
              </p>
            </div>

            <div className="list-group-item list-group-item-action p-4 border-dark mb-3">
              <div className="d-flex w-100 justify-content-between border-bottom border-dark pb-2 mb-2">
                <h5 className="mb-1 fw-bold">Sello Municipal INCLUIR PARA CRECER</h5>
                <small className="fw-bold" style={{ color: '#ff6600' }}>MIDIS</small>
              </div>
              <p className="mb-1 small">
                Reconocimiento otorgado por el Ministerio de Desarrollo e Inclusión Social por el cumplimiento excepcional de metas en el combate contra la anemia y la promoción del desarrollo infantil temprano en distritos de extrema pobreza.
              </p>
            </div>

            <div className="list-group-item list-group-item-action p-4 border-dark">
              <div className="d-flex w-100 justify-content-between border-bottom border-dark pb-2 mb-2">
                <h5 className="mb-1 fw-bold">Certificación "Eco-Municipio"</h5>
                <small className="fw-bold" style={{ color: '#ff6600' }}>MINAM</small>
              </div>
              <p className="mb-1 small">
                Distinción del Ministerio del Ambiente por las rigurosas políticas de protección de cabeceras de cuenca y la erradicación progresiva de botaderos informales en la jurisdicción de la reserva paisajística.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};