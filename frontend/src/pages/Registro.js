import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import { api } from '../api/api';

export const Registro = () => {
  const [form, setForm] = useState({ id_tipo_documento: '1', numero_documento: '', correo: '', password: '', celular: '', direccion: '' });
  const [entidadData, setEntidadData] = useState(null);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();
  const navigate = useNavigate();

  const consultarEntidadExterna = async () => {
    const num = form.numero_documento.trim();
    if (form.id_tipo_documento === '1' && num.length !== 8) {
      return showToast('El DNI debe contener exactamente 8 digitos.', 'danger');
    }
    if (form.id_tipo_documento === '2' && num.length !== 11) {
      return showToast('El RUC debe contener exactamente 11 digitos.', 'danger');
    }

    setLoading(true);
    try {
      const data = await api.get(`usuarios/externo/${form.id_tipo_documento}/${num}`);
      setEntidadData(data);
      setForm(prev => ({ ...prev, direccion: data.direccion_fiscal }));
      showToast('Datos validados con el padron oficial del estado.', 'success');
    } catch (error) {
      showToast('Documento de identidad no encontrado en el padron externo.', 'danger');
      setEntidadData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!entidadData) return showToast('Debe realizar la validacion de identidad obligatoria antes de continuar.', 'danger');
    
    setLoading(true);
    try {
      await api.post('usuarios/registrar', form);
      showToast('Cuenta de administrado creada con exito. Proceda a iniciar sesion.', 'success');
      navigate('/login');
    } catch (error) {
      showToast(`Fallo en el registro: ${error.message}`, 'danger');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card rounded-0 border-dark shadow-none" style={{ width: '550px' }}>
        <div className="card-header bg-dark text-white rounded-0 fw-bold text-center">
          REGISTRO DEL ADMINISTRADO CONTRIBUYENTE
        </div>
        <div className="card-body p-4 bg-light">
          <form onSubmit={handleSubmit}>
            <div className="row mb-3">
              <div className="col-md-5">
                <label className="fw-bold small mb-1">Tipo de Documento</label>
                <select className="form-select rounded-0 border-dark" value={form.id_tipo_documento} 
                  onChange={(e) => { setForm({...form, id_tipo_documento: e.target.value, numero_documento: ''}); setEntidadData(null); }}>
                  <option value="1">DNI (Persona Natural)</option>
                  <option value="2">RUC (Persona Juridica)</option>
                  <option value="3">Carnet de Extranjería</option>
                </select>
              </div>
              <div className="col-md-7">
                <label className="fw-bold small mb-1">Numero de Identidad</label>
                <div className="input-group">
                  <input type="text" className="form-control rounded-0 border-dark font-monospace" 
                    maxLength={form.id_tipo_documento === '1' ? '8' : form.id_tipo_documento === '2' ? '11' : '20'}
                    value={form.numero_documento} onChange={(e) => setForm({...form, numero_documento: e.target.value.replace(/\D/g, '')})} required />
                  <button type="button" className="btn btn-dark rounded-0 fw-bold px-3" onClick={consultarEntidadExterna} disabled={loading}>
                    VALIDAR
                  </button>
                </div>
              </div>
            </div>

            {entidadData && (
              <div className="p-3 mb-3 border border-dark bg-white small font-monospace animate__animated animate__fadeIn">
                <span className="text-success fw-bold d-block mb-1">✓ ENTIDAD VERIFICADA</span>
                <strong>Razon Social / Nombres:</strong> {entidadData.razon_social_o_nombres} <br/>
                {entidadData.apellido_paterno && <span><strong>Apellidos:</strong> {entidadData.apellido_paterno} {entidadData.apellido_materno}<br/></span>}
                <strong>Domicilio Fiscal:</strong> {entidadData.direccion_fiscal}
              </div>
            )}

            <div className="mb-3">
              <label className="fw-bold small mb-1">Correo Electrónico Corporativo / Personal</label>
              <input type="email" className="form-control rounded-0 border-dark" required
                value={form.correo} onChange={(e) => setForm({...form, correo: e.target.value})} />
            </div>

            <div className="row mb-4">
              <div className="col-md-6">
                <label className="fw-bold small mb-1">Celular de Contacto</label>
                <input type="text" className="form-control rounded-0 border-dark" maxLength="9" required
                  value={form.celular} onChange={(e) => setForm({...form, celular: e.target.value.replace(/\D/g, '')})} />
              </div>
              <div className="col-md-6">
                <label className="fw-bold small mb-1">Contraseña de Acceso</label>
                <input type="password" className="form-control rounded-0 border-dark" required
                  value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} />
              </div>
            </div>

            <button type="submit" className="btn w-100 fw-bold rounded-0 py-2" style={{ backgroundColor: '#ff6600', color: '#fff' }} disabled={loading || !entidadData}>
              CREAR CUENTA EN PLATAFORMA DIGITAL
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};