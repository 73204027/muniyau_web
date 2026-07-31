import React from 'react';
import { Link } from 'react-router-dom';

export const Home = () => {
  return (
    <div className="container-fluid p-0">
      <div id="heroCarousel" className="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-pause="false">
        
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active" aria-current="true"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="3"></button>
        </div>

        <div className="carousel-inner" style={{ height: '600px', backgroundColor: '#000' }}>
          
          {/* SLIDE 1: COMPROMISO */}
          <div className="carousel-item active h-100">
            <img src="/assets/img/compromiso.jpg" className="d-block w-100 h-100" style={{ objectFit: 'cover', opacity: '0.6' }} alt="Compromiso Yauyos" />
            <div className="carousel-caption d-flex flex-column justify-content-center h-100 animate__animated animate__fadeInUp">
              <h1 className="fw-bold display-4 text-white text-uppercase" style={{ textShadow: '2px 2px 4px #000' }}>Nuestro Compromiso</h1>
              <p className="lead fw-bold mb-4">Desarrollo sostenible e inclusión para nuestros 33 distritos.</p>
              <div><Link to="/nuestro-compromiso" className="btn btn-lg rounded-0 fw-bold border-2" style={{ backgroundColor: '#ff6600', color: '#fff' }}>CONOCE MÁS</Link></div>
            </div>
          </div>

          {/* SLIDE 2: GESTIÓN */}
          <div className="carousel-item h-100">
            <img src="/assets/img/gestion.jpg" className="d-block w-100 h-100" style={{ objectFit: 'cover', opacity: '0.6' }} alt="Gestión Municipal" />
            <div className="carousel-caption d-flex flex-column justify-content-center h-100">
              <h1 className="fw-bold display-4 text-white text-uppercase" style={{ textShadow: '2px 2px 4px #000' }}>Gestión 2023 - 2026</h1>
              <p className="lead fw-bold mb-4">Un gobierno de puertas abiertas y gerencia por resultados.</p>
              <div><Link to="/gestion" className="btn btn-light btn-lg rounded-0 fw-bold border-0 text-dark">VER EJES DE GESTIÓN</Link></div>
            </div>
          </div>

          {/* SLIDE 3: PREMIOS */}
          <div className="carousel-item h-100">
            <img src="/assets/img/premios.jpg" className="d-block w-100 h-100" style={{ objectFit: 'cover', opacity: '0.6' }} alt="Premios" />
            <div className="carousel-caption d-flex flex-column justify-content-center h-100">
              <h1 className="fw-bold display-4 text-white text-uppercase" style={{ textShadow: '2px 2px 4px #000' }}>Excelencia Pública</h1>
              <p className="lead fw-bold mb-4">Reconocidos a nivel nacional por nuestra modernización del estado.</p>
              <div><Link to="/premios" className="btn btn-lg rounded-0 fw-bold border-2" style={{ backgroundColor: '#ff6600', color: '#fff' }}>VER GALARDONES</Link></div>
            </div>
          </div>

          {/* SLIDE 4: TRANSPARENCIA */}
          <div className="carousel-item h-100">
            <img src="/assets/img/sesion-concejo.jpg" className="d-block w-100 h-100" style={{ objectFit: 'cover', opacity: '0.6' }} alt="Transparencia" />
            <div className="carousel-caption d-flex flex-column justify-content-center h-100">
              <h1 className="fw-bold display-4 text-white text-uppercase" style={{ textShadow: '2px 2px 4px #000' }}>Portal de Transparencia</h1>
              <p className="lead fw-bold mb-4">Presupuestos, licitaciones y normativa al alcance de un clic.</p>
              <div><Link to="/pte" className="btn btn-light btn-lg rounded-0 fw-bold border-0 text-dark">ACCEDER AL PTE</Link></div>
            </div>
          </div>

        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Anterior</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Siguiente</span>
        </button>
      </div>
      
      {/* SECCIÓN BIENVENIDA INFERIOR */}
      <div className="container my-5 py-4 text-center" style={{ maxWidth: '800px' }}>
        <h2 className="fw-bold" style={{ color: '#ff6600' }}>Bienvenido a la Plataforma MUNIYAU</h2>
        <p className="text-muted mt-3 font-monospace">
          Navega a través del menú superior para acceder a la Mesa de Partes Virtual, consultar tus estados de cuenta tributarios o acceder a la documentación de Transparencia.
        </p>
      </div>
    </div>
  );
};