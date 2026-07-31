import React from 'react';

export const NuestroCompromiso = () => {
  return (
    <div className="container mt-5 mb-5" style={{ maxWidth: '900px' }}>
      <div className="card shadow-none border border-dark rounded-0">
        <div className="card-header bg-dark text-white rounded-0 py-3">
          <h4 className="mb-0 fw-bold" style={{ color: '#ff6600' }}>NUESTRO COMPROMISO INSTITUCIONAL</h4>
        </div>
        <img 
          src="/assets/img/compromiso.jpg" 
          alt="Paisaje de la Provincia de Yauyos" 
          className="card-img-top rounded-0 border-bottom border-dark" 
          style={{ maxHeight: '350px', objectFit: 'cover' }} 
        />
        <div className="card-body p-5 bg-white text-dark">
          <h3 className="fw-bold mb-4">Desarrollo Sostenible para la Provincia de Yauyos</h3>
          <p className="lead" style={{ textAlign: 'justify' }}>
            La Municipalidad Provincial de Yauyos asume el compromiso inquebrantable de liderar el progreso económico, social y cultural de nuestros 33 distritos. Nuestra labor se fundamenta en la transparencia, la participación ciudadana y el respeto irrestricto por nuestro patrimonio natural, destacando la conservación de la Reserva Paisajística Nor Yauyos-Cochas.
          </p>
          
          <hr className="my-4 border-dark" />
          
          <h5 className="fw-bold mt-4" style={{ color: '#ff6600' }}>Pilares de Nuestro Compromiso</h5>
          <ul className="list-group list-group-flush border border-dark mt-3 rounded-0">
            <li className="list-group-item"><strong>Transformación Digital (MUNIYAU):</strong> Erradicar la burocracia mediante la digitalización de la Mesa de Partes y la implementación de Inteligencia Artificial para acelerar los tiempos de respuesta al administrado.</li>
            <li className="list-group-item"><strong>Inclusión Social y Rural:</strong> Garantizar el acceso a servicios básicos, saneamiento y programas sociales (Vaso de Leche, SISFOH) en las comunidades campesinas más alejadas de la provincia.</li>
            <li className="list-group-item"><strong>Impulso Agropecuario y Turístico:</strong> Brindar asistencia técnica a las juntas de regantes y promover el ecoturismo responsable como motores de la economía local.</li>
            <li className="list-group-item"><strong>Gobernanza Íntegra:</strong> Cero tolerancia a la corrupción mediante un Portal de Transparencia Estándar (PTE) actualizado en tiempo real.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};