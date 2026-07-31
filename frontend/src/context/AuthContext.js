import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

const readSession = () => {
  try {
    const saved = localStorage.getItem('muni_session');
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.error('Error leyendo la sesión:', error);
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(readSession());
    setLoading(false);
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('muni_session', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('muni_session');
  };

  // Añadir este useEffect justo antes del return en AuthProvider
  useEffect(() => {
    if (user) {
      console.group("DEBUGGING");
      console.log("ID Usuario:", user.id_usuario);
      console.log("Nombres:", user.nombres);
      console.log("id_rol detectado (BD):", user.id_rol);
      console.log("rol_nombre detectado (String):", user.rol_nombre);
      console.log("Estructura completa del payload:", user);
      console.groupEnd();
    } else {
      console.log("[AuthContext]: Estado actual -> Invitado (Sin sesión)");
    }
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);