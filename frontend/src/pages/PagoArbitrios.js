import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { api } from '../api/api';

export const PagoArbitrios = () => {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [deudas, setDeudas] = useState([]);
  
  // Centralización del estado inicial para limpieza segura
  const estadoInicialFormulario = { id_deuda: '', metodo_pago: '', numero_tarjeta: '', codigo_operacion: '' };
  const [form, setForm] = useState(estadoInicialFormulario);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      recuperarEstadoCuenta();
    }
  }, [user]);

  const recuperarEstadoCuenta = async () => {
    try {
      const data = await api.get(`tributaria/mis-deudas/${user.id_usuario}`);
      const pendientes = data.filter(d => d.estado_pago === 0);
      setDeudas(pendientes);
    } catch (error) {
      showToast('No se pudo estructurar el estado de cuenta del contribuyente.', 'danger');
    }
  };

  const handleDeudaChange = (e) => {
    setForm({ ...form, id_deuda: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.id_deuda) return showToast('Debe seleccionar un concepto de deuda tributaria para liquidar.', 'danger');
    if (!form.metodo_pago) return showToast('Especifique la modalidad de pago.', 'danger');

    if (form.metodo_pago === 'TARJETA' && form.numero_tarjeta.length !== 16) {
      return showToast('Estructura de tarjeta invalida. Ingrese 16 digitos numericos.', 'danger');
    }
    if (form.metodo_pago === 'BOLETA' && form.codigo_operacion.trim().length < 6) {
      return showToast('Codigo de voucher ilegible o muy corto.', 'danger');
    }

    setLoading(true);
    try {
      const res = await api.post('tributaria/pagar', {
        id_deuda: parseInt(form.id_deuda, 10),
        metodo_pago: form.metodo_pago,
        numero_tarjeta: form.numero_tarjeta,
        codigo_operacion: form.codigo_operacion
      });

      showToast(`Liquidacion Procesada. Trx: ${res.transaccion_id}. ${res.mensaje}`, 'success');
      
      // Limpieza segura de estados
      setForm(estadoInicialFormulario);
      await recuperarEstadoCuenta();
    } catch (error) {
      showToast(`Transaccion denegada por la tesoreria: ${error.message}`, 'danger');
    } finally {
      setLoading(false);
    }
  };

  const deudaSeleccionada = deudas.find(d => d.id_deuda === parseInt(form.id_deuda, 10));

  return (
    <div className="container mt-5" style={{ maxWidth: '650px' }}>
      <div className="card shadow-none border border-dark rounded-0">
        <div className="card-header bg-dark text-white rounded-0">
          <h5 className="mb-0 fw-bold">TESORERÍA VIRTUAL MUNICIPAL</h5>
        </div>
        <div className="card-body p-4 bg-white">
          <h3 className="fw-bold mb-4" style={{ color: '#ff6600' }}>Pago de Impuestos y Arbitrios</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="fw-bold small mb-2">Seleccione Cuenta por Pagar</label>
              <select className="form-select rounded-0 border-dark font-monospace" value={form.id_deuda} onChange={handleDeudaChange} required>
                <option value="">-- Compromisos Pendientes --</option>
                {deudas.map(d => (
                  <option key={d.id_deuda} value={d.id_deuda}>
                    [{d.anno_deuda}] {d.tributo_municipal} - S/ {d.monto_total}
                  </option>
                ))}
              </select>
            </div>

            {deudaSeleccionada && (
              <div className="p-3 bg-light border border-dark mb-4 font-monospace small">
                <span className="d-block"><strong>Codigo Contribuyente:</strong> {deudaSeleccionada.codigo_contribuyente}</span>
                <span className="d-block"><strong>Monto Insoluto:</strong> S/ {deudaSeleccionada.monto_insoluto}</span>
                <span className="d-block"><strong>Mora Acumulada:</strong> S/ {deudaSeleccionada.mora}</span>
                <span className="d-block text-danger fw-bold"><strong>Total a Liquidar:</strong> S/ {deudaSeleccionada.monto_total}</span>
              </div>
            )}

            <div className="mb-4">
              <label className="fw-bold small mb-2">Canal de Pago Digital</label>
              <select className="form-select rounded-0 border-dark" value={form.metodo_pago} onChange={(e) => setForm({ ...form, metodo_pago: e.target.value, numero_tarjeta: '', codigo_operacion: '' })} required>
                <option value="">Seleccionar canal...</option>
                <option value="TARJETA">Pasarela de Credito / Debito Visa - Mastercard</option>
                <option value="BOLETA">Validacion de Voucher (Deposito Banco de la Nacion)</option>
              </select>
            </div>

            {form.metodo_pago === 'TARJETA' && (
              <div className="mb-4 animate__animated animate__fadeIn">
                <label className="fw-bold small mb-2">Numero de Tarjeta Bancaria (16 digitos)</label>
                <input type="text" className="form-control rounded-0 border-dark font-monospace" maxLength="16" value={form.numero_tarjeta} onChange={(e) => setForm({ ...form, numero_tarjeta: e.target.value.replace(/\D/g, '') })} placeholder="4000123456789010" required />
              </div>
            )}

            {form.metodo_pago === 'BOLETA' && (
              <div className="mb-4 animate__animated animate__fadeIn">
                <label className="fw-bold small mb-2">Codigo de Operacion Bancaria</label>
                <input type="text" className="form-control rounded-0 border-dark font-monospace" value={form.codigo_operacion} onChange={(e) => setForm({ ...form, codigo_operacion: e.target.value.toUpperCase() })} placeholder="OP-2026XYZ" required />
              </div>
            )}

            <button type="submit" className="btn btn-dark w-100 rounded-0 fw-bold py-2 fs-5" disabled={loading || !form.metodo_pago}>
              {loading ? 'PROCESANDO TRANSACCIÓN CIPHER...' : 'CONFIRMAR Y LIQUIDAR OBLIGACIÓN'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};