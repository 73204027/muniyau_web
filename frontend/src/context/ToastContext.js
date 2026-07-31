import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const ToastContext = createContext(null);

const toastStyles = {
  success: { background: '#d1e7dd', color: '#0f5132', borderLeft: '5px solid #198754' },
  danger: { background: '#f8d7da', color: '#842029', borderLeft: '5px solid #dc3545' },
  warning: { background: '#fff3cd', color: '#664d03', borderLeft: '5px solid #ffc107' },
  info: { background: '#cff4fc', color: '#055160', borderLeft: '5px solid #0dcaf0' }
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const timersRef = useRef(new Map());

  const closeToast = useCallback((id) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }

    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((mensaje, tipo = 'danger') => {
    const id = Date.now() + Math.random();

    setToasts((prev) => [...prev, { id, mensaje, tipo }]);

    const timer = setTimeout(() => {
      closeToast(id);
    }, 4000);

    timersRef.current.set(id, timer);
  }, [closeToast]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => clearTimeout(timer));
      timersRef.current.clear();
    };
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <div style={{ position: 'fixed', top: '20px', right: '20px', zIndex: 9999, width: '320px' }}>
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`alert alert-${t.tipo} shadow-sm border-0 mb-2 animate__animated animate__fadeInRight`}
            style={toastStyles[t.tipo] || toastStyles.danger}
          >
            <div className="d-flex justify-content-between align-items-center gap-2">
              <span>{t.mensaje}</span>
              <button
                type="button"
                className="btn-close small"
                onClick={() => closeToast(t.id)}
                aria-label="Cerrar"
              />
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);