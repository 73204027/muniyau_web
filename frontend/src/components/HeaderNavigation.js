import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../api/api';
import { Link } from 'react-router-dom';

export const HeaderNavigation = () => {
  const { user, logout } = useAuth();
  const rol = user?.rol_nombre?.toUpperCase();
  const [showNotif, setShowNotif] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [notificaciones, setNotificaciones] = useState([]);
  const notifRef = useRef(null);

  // EFECTO 1: Carga inicial de notificaciones (Solo se ejecuta al iniciar sesión)
  useEffect(() => {
    if (user) {
      cargarNotificaciones();
    }
  }, [user]);

  // EFECTO 2: Manejador de eventos para clics fuera del menú de notificaciones
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotif(false);
        // Validar si hay no leídas para mandar la petición PUT
        if (notificaciones.some(n => n.leido === 0)) {
          marcarComoLeidas();
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [notificaciones]);

  const cargarNotificaciones = async () => {
    try {
      const data = await api.get(`operaciones/notificaciones/${user.id_usuario}`);
      setNotificaciones(data);
    } catch (err) {
      console.error(err);
    }
  };

  const marcarComoLeidas = async () => {
    try {
      await api.put('operaciones/notificaciones/leidas', user.id_usuario, {});
      setNotificaciones(prev => prev.map(n => ({ ...n, leido: 1 })));
    } catch (err) {
      console.error(err);
    }
  };

  const unreadCount = notificaciones.filter(n => n.leido === 0).length;

  console.log("USER LOGIN:", user);
  console.log("ROL ORIGINAL:", user?.rol_nombre);
  console.log("ROL NORMALIZADO:", rol);
  return (
    <div ref={notifRef} className="w-100">
      <div className="bg-dark text-white d-flex justify-content-end align-items-center px-4" style={{ height: '45px', width: '100%' }}>
        <div className="position-relative me-4">
          <button className="btn btn-dark btn-sm position-relative border-0" onClick={() => { setShowNotif(!showNotif); if(!showNotif) cargarNotificaciones(); }}>
            <span className="bi bi-bell-fill" style={{ fontSize: '1.2rem' }}>🔔</span>
            {unreadCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.65rem' }}>
                {unreadCount}
              </span>
            )}
          </button>
          {showNotif && (
            <div className="position-absolute bg-white text-dark border shadow rounded mt-2 p-2" style={{ right: 0, width: '320px', zIndex: 1050, maxHeight: '400px', overflowY: 'auto' }}>
              <h6 className="border-bottom pb-2 px-2 fw-bold m-0">Notificaciones</h6>
              <div className="list-group list-group-flush">
                {notificaciones.length === 0 ? (
                  <div className="p-3 text-center text-muted small">No hay notificaciones</div>
                ) : (
                  notificaciones.map(n => (
                    <div key={n.id_notificacion} className="list-group-item p-2 border-bottom-0" style={{ backgroundColor: n.leido === 0 ? '#fff3cd' : '#ffffff' }}>
                      <div className="fw-bold small">{n.titulo}</div>
                      <div className="text-muted" style={{ fontSize: '0.75rem' }}>{n.mensaje}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="position-relative">
  <button className="btn btn-outline-light btn-sm d-flex align-items-center border-0" onClick={() => setShowUserMenu(!showUserMenu)}>
    <div className="rounded-circle bg-white d-flex align-items-center justify-content-center me-2" style={{ width: '24px', height: '24px', color: '#000' }}>
      👤
    </div>
    <span className="small">{user ? `${user.nombres} (${rol})` : 'Invitado'}</span>
  </button>
  {showUserMenu && (
    <div className="position-absolute bg-white text-dark border shadow rounded mt-2 py-1" style={{ right: 0, width: '180px', zIndex: 1050 }}>
      {user ? (
        <>
          <button className="dropdown-item py-2 small">Ajustes de usuario</button>
          <button className="dropdown-item py-2 small text-danger" onClick={() => { logout(); setShowUserMenu(false); }}>Cerrar sesión</button>
        </>
      ) : (
        <>
          <a className="dropdown-item py-2 small fw-bold" href="/login">Iniciar Sesión</a>
          <a className="dropdown-item py-2 small" href="/registro">Registrarse</a>
        </>
      )}
    </div>
  )}
</div>
      </div>

      <nav className="navbar navbar-expand-lg navbar-dark bg-secondary px-4 m-0 p-0" style={{ height: '50px' }}>
        <div className="collapse navbar-collapse h-100">
          <ul className="navbar-nav me-auto h-100 align-items-center">
            {(!user || rol === 'CIUDADANO') ? (
              <>
                <li className="nav-item dropdown h-100 d-flex align-items-center">
                  <button
                    className="nav-link dropdown-toggle text-white fw-semibold px-3 h-100 d-flex align-items-center btn btn-link text-decoration-none border-0"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    LA MUNICIPALIDAD
                  </button>
                  <ul className="dropdown-menu mt-0 shadow border-0 rounded-0">
                    <li><Link className="dropdown-item small" to="/nuestro-compromiso">Nuestro Compromiso</Link></li>
                    <li><Link className="dropdown-item small" to="/gestion">Gestión</Link></li>
                    <li><Link className="dropdown-item small" to="/premios">Premios</Link></li>
                    <li><Link className="dropdown-item small" to="/normas-emitidas">Normas Emitidas</Link></li>
                  </ul>
                </li>
                <li className="nav-item dropdown h-100 d-flex align-items-center">
                  <button
                    className="nav-link dropdown-toggle text-white fw-semibold px-3 h-100 d-flex align-items-center btn btn-link text-decoration-none border-0"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    SERVICIOS AL CIUDADANO
                  </button>

                  <ul className="dropdown-menu mt-0 shadow border-0 rounded-0">
                    <li>
                      <h6 className="dropdown-header">Mesa de Partes Virtual</h6>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/mesa-partes">
                        Nuevo Trámite
                      </Link>
                    </li>

                    <li><hr className="dropdown-divider" /></li>

                    <li>
                      <h6 className="dropdown-header">Administración Tributaria</h6>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/arbitrios">
                        Pagar Arbitrios
                      </Link>
                    </li>

                    <li><hr className="dropdown-divider" /></li>

                    <li>
                      <h6 className="dropdown-header">Desarrollo Urbano</h6>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/mesa-partes">
                        Licencias de Edificación
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/mesa-partes">
                        Conformidad de Obra
                      </Link>
                    </li>

                    <li><hr className="dropdown-divider" /></li>

                    <li>
                      <h6 className="dropdown-header">Transparencia</h6>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/pte">
                        Portal de Transparencia (PTE)
                      </Link>
                    </li>
                  </ul>
                </li>
              </>
            ) : (
              <>
                {rol === 'FUNCIONARIO' && (
                  <>
                    <li className="nav-item dropdown h-100 d-flex align-items-center">
                      <button
                        className="nav-link dropdown-toggle text-white fw-semibold px-3 h-100 d-flex align-items-center btn btn-link text-decoration-none border-0"
                        type="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        Inteligencia Tributaria
                      </button>

                      <ul className="dropdown-menu mt-0 shadow border-0 rounded-0">
                        <li>
                          <Link className="dropdown-item small" to="/dashboard-riesgo">
                            Panel General
                          </Link>
                        </li>
                        <li>
                          <Link className="dropdown-item small" to="/dashboard-riesgo">
                            Riesgo de Impago
                          </Link>
                        </li>
                        <li>
                          <Link className="dropdown-item small" to="/verificador-identidad">
                            RENIEC / MINSA
                          </Link>
                        </li>
                      </ul>
                    </li>

                    <li className="nav-item dropdown h-100 d-flex align-items-center">
                      <button
                        className="nav-link dropdown-toggle text-white fw-semibold px-3 h-100 d-flex align-items-center btn btn-link text-decoration-none border-0"
                        type="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        Operaciones
                      </button>

                      <ul className="dropdown-menu mt-0 shadow border-0 rounded-0">
                        <li>
                          <Link className="dropdown-item small" to="/bandeja">
                            Mesa de Partes: Bandeja
                          </Link>
                        </li>
                        <li>
                          <Link className="dropdown-item small" to="/verificador-identidad">
                            RENIEC / MINSA
                          </Link>
                        </li>
                      </ul>
                    </li>
                  </>
                )}
                {rol === 'ADMIN' && (
                  <li className="nav-item dropdown h-100 d-flex align-items-center">
                    <button
                      className="nav-link dropdown-toggle text-white fw-semibold px-3 h-100 d-flex align-items-center btn btn-link text-decoration-none border-0"
                      type="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      Administrador
                    </button>

                    <ul className="dropdown-menu mt-0 shadow border-0 rounded-0">
                      <li>
                        <Link className="dropdown-item small" to="/admin">
                          Control de Acceso
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item small" to="/admin">
                          Registro de Eventos (Logs)
                        </Link>
                      </li>
                    </ul>
                  </li>
                )}
              </>
            )}
          </ul>
        </div>
      </nav>
    </div>
  );
};