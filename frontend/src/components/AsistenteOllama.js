import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';

export const AsistenteOllama = () => {
  const [abierto, setAbierto] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [historial, setHistorial] = useState([{ rol: 'ia', texto: 'Hola. Soy el agente analítico municipal. ¿En qué te asesoro hoy?' }]);
  const [cargando, setCargando] = useState(false);
  const { showToast } = useToast();

  const handleEnviar = async (e) => {
    e.preventDefault();
    if (!mensaje.trim()) return;

    const query = mensaje;
    setHistorial([...historial, { rol: 'user', texto: query }]);
    setMensaje('');
    setCargando(true);

    try {
      // Mock de degradación elegante: Intenta consumir un endpoint local; si falla, responde con fallo controlado.
      const res = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'llama3', prompt: query, stream: false })
      });
      
      if (!res.ok) throw new Error('Ollama offline');
      const data = await res.json();
      setHistorial(prev => [...prev, { rol: 'ia', texto: data.response }]);
    } catch (error) {
      // Graceful degradation
      showToast('Ollama LLM local inactivo. Fallback activado.', 'danger');
      setHistorial(prev => [...prev, { rol: 'ia', texto: '[Modo Offline]: No puedo conectar con el motor local LLM en este momento. Por favor, revisa tus consultas a través del panel principal.' }]);
    } finally {
      setCargando(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setAbierto(!abierto)}
        className="btn rounded-circle shadow-lg border-2 border-dark"
        style={{ position: 'fixed', bottom: '30px', right: '30px', width: '60px', height: '60px', backgroundColor: '#ff6600', color: '#fff', zIndex: 1000, fontSize: '24px' }}
      >
        {abierto ? '✖' : '🤖'}
      </button>

      {abierto && (
        <div className="card shadow-lg border-dark rounded-0" style={{ position: 'fixed', bottom: '100px', right: '30px', width: '350px', height: '450px', zIndex: 1000, display: 'flex', flexDirection: 'column' }}>
          <div className="card-header bg-dark text-white rounded-0 fw-bold border-bottom border-warning d-flex justify-content-between align-items-center">
            <span>LLM Asistente (Ollama)</span>
            <span style={{ color: '#ff6600', fontSize: '10px' }}>● ONLINE</span>
          </div>
          <div className="card-body bg-light overflow-auto p-3" style={{ flexGrow: 1 }}>
            {historial.map((msg, i) => (
              <div key={i} className={`mb-2 text-${msg.rol === 'user' ? 'end' : 'start'}`}>
                <div className={`d-inline-block p-2 border border-dark rounded-0 small ${msg.rol === 'user' ? 'bg-white text-dark' : 'bg-dark text-white'}`} style={{ maxWidth: '85%' }}>
                  {msg.texto}
                </div>
              </div>
            ))}
            {cargando && <div className="text-start small fw-bold mt-2" style={{ color: '#ff6600' }}>Pensando...</div>}
          </div>
          <div className="card-footer p-0 border-top border-dark rounded-0">
            <form onSubmit={handleEnviar} className="d-flex">
              <input type="text" className="form-control rounded-0 border-0" placeholder="Escribe un comando..." value={mensaje} onChange={(e) => setMensaje(e.target.value)} disabled={cargando} />
              <button type="submit" className="btn btn-dark rounded-0 fw-bold" disabled={cargando}>{'>'}</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};