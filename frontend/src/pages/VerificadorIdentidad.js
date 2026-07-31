import React, { useState } from 'react';
import { api } from '../api/api';
import { useToast } from '../context/ToastContext';

export const VerificadorIdentidad = () => {
  const [form, setForm] = useState({ id_tipo_documento: '1', numero_documento: '' });
  const [resultados, setResultados] = useState(null);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const realizarVerificacion = async (e) => {
    e.preventDefault();
    const num = form.numero_documento.trim();
    
    if (form.id_tipo_documento === '1' && num.length !== 8) return showToast('El DNI debe contener 8 digitos.', 'danger');
    if (form.id_tipo_documento === '2' && num.length !== 11) return showToast('El RUC debe contener 11 digitos.', 'danger');

    setLoading(true);
    setResultados(null);
    try {
      // Si es RUC, se omite la llamada al MINSA
      if (form.id_tipo_documento === '2') {
        const reniec = await api.get(`usuarios/externo/${form.id_tipo_documento}/${num}`);
        setResultados({ reniec, minsa: null });
        showToast('Consulta SUNAT/RUC exitosa', 'success');
      } else {
        const [reniec, minsa] = await Promise.all([
          api.get(`usuarios/externo/${form.id_tipo_documento}/${num}`),
          api.get(`operaciones/verificar/minsa/${form.id_tipo_documento}/${num}`)
        ]);
        setResultados({ reniec, minsa });
        showToast('Interoperabilidad exitosa (RENIEC/MINSA)', 'success');
      }
    } catch (error) {
      showToast(error.message || 'Sin registros en bases de datos gubernamentales.', 'danger');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid px-4 mt-4">
      <h2 className="fw-bold mb-4 border-bottom border-dark pb-2">VERIFICACIÓN DE IDENTIDAD <span style={{ color: '#ff6600' }}>[PIM]</span></h2>
      
      <div className="card shadow-none border-dark rounded-0 mb-4" style={{ maxWidth: '650px' }}>
        <div className="card-body bg-light">
          <form onSubmit={realizarVerificacion} className="d-flex gap-2">
            <select className="form-select rounded-0 border-dark" style={{ width: '150px' }} value={form.id_tipo_documento} 
              onChange={(e) => { setForm({ id_tipo_documento: e.target.value, numero_documento: ''}); setResultados(null); }}>
              <option value="1">DNI</option>
              <option value="2">RUC</option>
              <option value="3">CE</option>
            </select>
            <input type="text" className="form-control rounded-0 border-dark" placeholder="Numero de documento..." 
              value={form.numero_documento} onChange={(e) => setForm({...form, numero_documento: e.target.value.replace(/\D/g, '')})} 
              maxLength={form.id_tipo_documento === '1' ? '8' : form.id_tipo_documento === '2' ? '11' : '20'} />
            <button type="submit" className="btn btn-dark rounded-0 fw-bold px-4" disabled={loading || !form.numero_documento}>
              {loading ? 'BUSCANDO...' : 'CONSULTAR'}
            </button>
          </form>
        </div>
      </div>

      {resultados && (
        <div className="row">
          <div className="col-md-6 mb-3 animate__animated animate__fadeInLeft">
            <div className="card rounded-0 border-dark h-100">
              <div className="card-header bg-dark text-white rounded-0 fw-bold">DATOS EXTERNOS (RENIEC/SUNAT)</div>
              <ul className="list-group list-group-flush font-monospace small">
                <li className="list-group-item"><strong>Nombres / Razón Social:</strong> <br/>{resultados.reniec.razon_social_o_nombres}</li>
                {resultados.reniec.apellido_paterno && (
                  <li className="list-group-item"><strong>Apellidos:</strong> <br/>{resultados.reniec.apellido_paterno} {resultados.reniec.apellido_materno}</li>
                )}
                <li className="list-group-item"><strong>Fecha Constitución/Nac.:</strong> {resultados.reniec.fecha_constitucion_nacimiento}</li>
                <li className="list-group-item"><strong>Dirección Fiscal:</strong> {resultados.reniec.direccion_fiscal}</li>
                <li className="list-group-item"><strong>Estado:</strong> <span className="text-success fw-bold">{resultados.reniec.estado_contribuyente}</span></li>
              </ul>
            </div>
          </div>
          
          <div className="col-md-6 mb-3 animate__animated animate__fadeInRight">
            <div className="card rounded-0 border-dark h-100">
              <div className="card-header rounded-0 fw-bold text-white" style={{ backgroundColor: '#ff6600' }}>DATOS CLÍNICOS MINSA</div>
              {resultados.minsa ? (
                <ul className="list-group list-group-flush font-monospace small">
                  <li className="list-group-item"><strong>Seguro Activo:</strong> {resultados.minsa.seguro_activo ? 'SÍ' : 'NO'}</li>
                  <li className="list-group-item"><strong>Tipo de Seguro:</strong> {resultados.minsa.tipo_seguro}</li>
                  <li className="list-group-item"><strong>Última Atención:</strong> {resultados.minsa.ultima_atencion}</li>
                  <li className="list-group-item"><strong>Grupo Sanguíneo:</strong> {resultados.minsa.grupo_sanguineo}</li>
                  <li className="list-group-item"><strong>Alergias:</strong> {resultados.minsa.alergias_registradas}</li>
                </ul>
              ) : (
                <div className="card-body d-flex align-items-center justify-content-center text-muted font-monospace small">
                  [ Consulta no aplicable para Personas Jurídicas ]
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};