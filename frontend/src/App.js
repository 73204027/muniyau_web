import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { HeaderNavigation } from './components/HeaderNavigation';
import { AsistenteOllama } from './components/AsistenteOllama';
import { MesaPartes } from './pages/MesaPartes';
import { PagoArbitrios } from './pages/PagoArbitrios';
import { RiesgoImpagoDashboard } from './pages/RiesgoImpagoDashboard';
import { BandejaFuncionario } from './pages/BandejaFuncionario';
import { AdminPanel } from './pages/AdminPanel';
import { PortalTransparencia } from './pages/PortalTransparencia';
import { useAuth } from './context/AuthContext';
import { Login } from './pages/Login';
import { Registro } from './pages/Registro';
import { VerificadorIdentidad } from './pages/VerificadorIdentidad';
import { NuestroCompromiso } from './pages/NuestroCompromiso';
import { Gestion } from './pages/Gestion';
import { Premios } from './pages/Premios';
import { NormasEmitidas } from './pages/NormasEmitidas';
import { Home } from './pages/Home';
import { Footer } from './components/Footer';

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="container mt-5">Cargando sesión...</div>;
  }

  // Validación RBAC agnóstica (Soporta JOIN de BD o Llave Foránea)
  const isFuncionario = user?.rol_nombre === 'FUNCIONARIO' || user?.id_rol === 2;
  const isAdmin = user?.rol_nombre === 'ADMIN' || user?.id_rol === 3;
  const isCiudadano = !user || user?.rol_nombre === 'CIUDADANO' || user?.id_rol === 1 || (!isFuncionario && !isAdmin);

  return (
    <Router>
      <div className="App bg-light d-flex flex-column min-vh-100 font-monospace">
        {user && <HeaderNavigation />}

        <main className="flex-grow-1">
          <Routes>
            {!user ? (
              <>
                <Route path="/login" element={<Login />} />
                <Route path="/registro" element={<Registro />} />
                <Route path="*" element={<Navigate to="/login" replace />} />
              </>
            ) : (
              <>
                {/* Enrutamiento Condicional en la Raíz */}
                <Route
                  path="/"
                  element={
                    isCiudadano ? (
                      <Home />
                    ) : (
                      <div className="container mt-5 pt-5 text-center animate__animated animate__fadeIn">
                        <h2 className="fw-bold" style={{ color: '#ff6600' }}>SISTEMA OPERATIVO MUNIYAU</h2>
                        <p className="lead text-muted font-monospace mt-3">
                          Sesión de empleado activa. Seleccione un módulo de gestión en la barra superior para iniciar sus operaciones.
                        </p>
                      </div>
                    )
                  }
                />

                <Route path="/mesa-partes" element={<MesaPartes />} />
                <Route path="/arbitrios" element={<PagoArbitrios />} />
                <Route path="/pte" element={<PortalTransparencia />} />
                <Route path="/nuestro-compromiso" element={<NuestroCompromiso />} />
                <Route path="/gestion" element={<Gestion />} />
                <Route path="/premios" element={<Premios />} />
                <Route path="/normas-emitidas" element={<NormasEmitidas />} />
                <Route path="/verificador-identidad" element={<VerificadorIdentidad />} />

                {/* Rutas Protegidas */}
                <Route
                  path="/dashboard-riesgo"
                  element={isFuncionario ? <RiesgoImpagoDashboard /> : <Navigate to="/" replace />}
                />
                <Route
                  path="/bandeja"
                  element={isFuncionario ? <BandejaFuncionario /> : <Navigate to="/" replace />}
                />
                <Route
                  path="/admin"
                  element={isAdmin ? <AdminPanel /> : <Navigate to="/" replace />}
                />

                <Route path="/login" element={<Navigate to="/" replace />} />
                <Route path="/registro" element={<Navigate to="/" replace />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </>
            )}
          </Routes>
        </main>

        {isCiudadano && <AsistenteOllama />}
        {user && <Footer />}
      </div>
    </Router>
  );
}

export default App;