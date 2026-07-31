import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { api } from '../api/api';

export const MesaPartes = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const fileInputRef = useRef(null);

  const [catalogo, setCatalogo] = useState([]);
  
  // Estado inicial centralizado
  const estadoInicialFormulario = { id_area: '', id_catalogo: '', complejidad_base: 1.0, dias_para_vencimiento: 30 };
  const [form, setForm] = useState(estadoInicialFormulario);
  
  const [pdfs, setPdfs] = useState([]);
  const [imagen, setImagen] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      cargarCatálogoTramites();
    }
  }, [user]);

  const cargarCatálogoTramites = async () => {
    try {
      // Corrección de endpoint: Se asume que existe la ruta tramites/catalogo. 
      // Si falla, decanta en el array duro para no quebrar la UI temporalmente.
      const datos = await api.get('tramites/catalogo'); 
      setCatalogo(datos);
    } catch (error) {
      console.warn('Endpoint de catálogo no disponible. Cargando matriz de contingencia.');
      const mockCatalogoDB = [
        { id_catalogo: 1, id_area: 2, nombre_tramite: 'Licencia de Edificación', complejidad_base: 1.5, dias_para_vencimiento: 45 },
        { id_catalogo: 2, id_area: 2, nombre_tramite: 'Conformidad de Obra', complejidad_base: 1.2, dias_para_vencimiento: 30 },
        { id_catalogo: 3, id_area: 3, nombre_tramite: 'Matrimonio Civil', complejidad_base: 1.0, dias_para_vencimiento: 60 },
        { id_catalogo: 4, id_area: 4, nombre_tramite: 'Reporte de Incidencia', complejidad_base: 0.5, dias_para_vencimiento: 5 }
      ];
      setCatalogo(mockCatalogoDB);
    }
  };

  const handleTramiteChange = (e) => {
    const seleccionado = catalogo.find(t => t.id_catalogo === parseInt(e.target.value, 10));
    if (seleccionado) {
      setForm({
        id_catalogo: seleccionado.id_catalogo,
        id_area: seleccionado.id_area,
        complejidad_base: seleccionado.complejidad_base,
        dias_para_vencimiento: seleccionado.dias_para_vencimiento
      });
    } else {
      setForm(estadoInicialFormulario);
    }
  };

  const handleFileSelection = (e) => {
    const listaArchivos = Array.from(e.target.files);
    const documentosPdf = listaArchivos.filter(f => f.type === 'application/pdf');
    const documentosImagen = listaArchivos.filter(f => f.type.startsWith('image/'));

    if (documentosPdf.length > 2) {
      showToast('Las bases del sistema restringen la carga a un maximo de 2 documentos PDF.', 'danger');
      e.target.value = '';
      return;
    }

    if (documentosImagen.length > 1) {
      showToast('Las bases del sistema restringen la carga a un maximo de 1 imagen sustentatoria.', 'danger');
      e.target.value = '';
      return;
    }

    if (listaArchivos.length !== (documentosPdf.length + documentosImagen.length)) {
      showToast('Formato de archivo denegado. Solo se admiten extensiones PDF, JPG o PNG.', 'danger');
      e.target.value = '';
      return;
    }

    setPdfs(documentosPdf);
    setImagen(documentosImagen[0] || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return showToast('Requiere autenticacion activa para procesar solicitudes.', 'danger');
    if (!form.id_catalogo) return showToast('Debe seleccionar una modalidad de tramite valida.', 'danger');
    if (pdfs.length === 0 && !imagen) return showToast('Debe adjuntar la documentacion obligatoria.', 'danger');

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('id_usuario_solicitante', user.id_usuario);
      formData.append('id_catalogo', form.id_catalogo);
      formData.append('id_area', form.id_area);
      formData.append('complejidad_base', form.complejidad_base);
      formData.append('dias_para_vencimiento', form.dias_para_vencimiento);
      
      pdfs.forEach(file => {
        formData.append('documentos', file);
      });
      if (imagen) {
        formData.append('documentos', imagen);
      }

      const res = await api.post('tramites/nuevo', formData);
      showToast(`Expediente registrado con exito. Codigo de seguimiento: ${res.data.codigo_seguimiento}`, 'success');
      
      // Limpieza segura post-submit
      setForm(estadoInicialFormulario);
      setPdfs([]);
      setImagen(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (error) {
      showToast(`Fallo en el resguardo del expediente: ${error.message}`, 'danger');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-none border border-dark rounded-0">
        <div className="card-header bg-dark text-white rounded-0 py-3">
          <h4 className="mb-0 fw-bold" style={{ color: '#ff6600' }}>MESA DE PARTES VIRTUAL</h4>
        </div>
        <div className="card-body p-4 bg-white text-dark">
          <div className="alert alert-warning rounded-0 border-dark small mb-4">
            <strong>Guia Informativa Municipal:</strong> Disponga de sus documentos digitalizados antes de iniciar. El sistema evaluara de forma automatica mediante redes neuronales la prioridad de su atencion en base a los plazos de vencimiento legal.
          </div>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="fw-bold small mb-2">Administrado Contribuyente</label>
              <input type="text" className="form-control bg-light rounded-0 border-dark fw-bold" value={`${user.nombres} ${user.apellido_paterno || ''}`} readOnly />
            </div>

            <div className="mb-4">
              <label className="fw-bold small mb-2">Tipo de Procedimiento Administrativo</label>
              <select className="form-select rounded-0 border-dark" value={form.id_catalogo} onChange={handleTramiteChange} required>
                <option value="">-- Seleccionar Procedimiento del TUPA --</option>
                {catalogo.map(t => (
                  <option key={t.id_catalogo} value={t.id_catalogo}>{t.nombre_tramite}</option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label className="fw-bold small mb-2">Carga Multimodal de Requisitos (Max. 2 PDFs y 1 Imagen)</label>
              <input type="file" className="form-control rounded-0 border-dark" multiple accept=".pdf, image/jpeg, image/png" onChange={handleFileSelection} ref={fileInputRef} required />
              <div className="mt-2 small text-muted font-monospace">
                PDFs detectados: {pdfs.length} | Imagen detectada: {imagen ? '1 (Correcto)' : '0'}
              </div>
            </div>

            <button type="submit" className="btn w-100 fw-bold rounded-0 py-2 fs-5" style={{ backgroundColor: '#ff6600', color: '#fff' }} disabled={loading}>
              {loading ? 'EJECUTANDO PIPELINE OCR / INFERENCIA ONNX...' : 'PRESENTAR EXPEDIENTE'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};