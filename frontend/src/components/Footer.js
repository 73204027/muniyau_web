import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-3 mt-auto border-top border-warning border-3">
      <div className="container font-monospace">
        <div className="row">
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3" style={{ color: '#ff6600' }}>MUNIYAU DIGITAL</h5>
            <p className="small text-muted" style={{ textAlign: 'justify' }}>
              Plataforma de servicios digitales de la Municipalidad Provincial de Yauyos. Desarrollada para acercar la gestión pública al ciudadano mediante Inteligencia Artificial y cero papel.
            </p>
          </div>
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">Enlaces Rápidos</h5>
            <ul className="list-unstyled small">
              <li className="mb-2"><Link to="/nuestro-compromiso" className="text-decoration-none text-light hover-warning">Nuestro Compromiso</Link></li>
              <li className="mb-2"><Link to="/mesa-partes" className="text-decoration-none text-light">Mesa de Partes Virtual</Link></li>
              <li className="mb-2"><Link to="/arbitrios" className="text-decoration-none text-light">Pago de Tributos</Link></li>
              <li className="mb-2"><Link to="/pte" className="text-decoration-none text-light">Portal de Transparencia</Link></li>
            </ul>
          </div>
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">Contacto Directo</h5>
            <ul className="list-unstyled small text-muted">
              <li className="mb-2">📍 Plaza de Armas S/N, Yauyos, Lima</li>
              <li className="mb-2">📞 Central: (01) 539-1234</li>
              <li className="mb-2">✉️ mesadepartes@muniyauyos.gob.pe</li>
              <li className="mb-2">🕒 Lun - Vie: 08:00 AM - 05:00 PM</li>
            </ul>
          </div>
        </div>
        <div className="row mt-3 border-top border-secondary pt-3">
          <div className="col text-center">
            <span className="small text-muted">© 2026 Municipalidad Provincial de Yauyos. Todos los derechos reservados. Desarrollado por la Gerencia de TI.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};