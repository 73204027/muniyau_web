import TributariaRepository from "../repositories/TributariaRepository.js";
import MLService from "./MLService.js";
import MLPreprocessingService from "./MLPreprocessingService.js";

class TributariaService {
  constructor() {
    this.tributariaRepository = new TributariaRepository();
    this.mlService = new MLService();
  }

  async obtenerEstadisticasGenerales() {
    const stats = await this.tributariaRepository.getDashboardStats();
    return {
      total_deudas_registradas: parseInt(stats.total_deudas_registradas, 10) || 0,
      total_recaudado: parseFloat(stats.total_recaudado) || 0.00,
      total_pendiente: parseFloat(stats.total_pendiente) || 0.00,
      total_moras_acumuladas: parseFloat(stats.total_moras_acumuladas) || 0.00,
      total_contribuyentes_afectados: parseInt(stats.total_contribuyentes_afectados, 10) || 0
    };
  }

  async obtenerCiudadanosDeAltoRiesgo(queryLimite) {
    let limite = parseInt(queryLimite, 10);
    if (Number.isNaN(limite) || limite <= 0) {
      limite = 10;
    }
    return await this.tributariaRepository.getRiesgoImpagoAlto(limite);
  }

  async obtenerEstadoCuentaUsuario(idUsuarioRaw) {
    const idUsuario = parseInt(idUsuarioRaw, 10);
    if (Number.isNaN(idUsuario) || idUsuario <= 0) {
      throw new Error("El identificador de usuario proporcionado no es valido");
    }
    return await this.tributariaRepository.getDeudasPorUsuario(idUsuario);
  }

  async recalcularRiesgoImpago() {
    console.log("[IMPAGO-ML] Consultando deudas para recalculo inicial...");
    const deudas = await this.tributariaRepository.getDeudasParaPrediccion();
    console.log(`[IMPAGO-ML] Deudas encontradas: ${deudas.length}`);

    let procesadas = 0;
    for (const deuda of deudas) {
      const features = [
        Number(deuda.antiguedad_anios) || 0,
        Number(deuda.monto_total) || 0,
        Number(deuda.mora) || 0,
        Number(deuda.es_persona_juridica) || 0,
        Number(deuda.es_arbitrio) || 0
      ];

      const normalized = MLPreprocessingService.normalizeImpago(features);
      const probabilidad = await this.mlService.predictImpago(normalized);

      console.log(`[IMPAGO-ML] Deuda ${deuda.id_deuda} -> probabilidad calculada: ${probabilidad}`);

      await this.tributariaRepository.actualizarProbabilidadImpago(deuda.id_deuda, probabilidad);
      procesadas++;
    }

    console.log(`[IMPAGO-ML] Recalculo terminado. Total procesadas: ${procesadas}`);
    return {
      procesadas: deudas.length,
      mensaje: "Riesgo de impago recalculado correctamente"
    };
  }

  async procesarSimulacionPago(body) {
    const idDeuda = parseInt(body.id_deuda, 10);
    if (Number.isNaN(idDeuda) || idDeuda <= 0) {
      throw new Error("El identificador de la deuda es requerido y debe ser numerico");
    }

    if (!body.metodo_pago) {
      throw new Error("Debe especificar un metodo de pago valido");
    }

    if (body.metodo_pago === "TARJETA") {
      if (!body.numero_tarjeta || body.numero_tarjeta.trim().length !== 16) {
        throw new Error("El numero de tarjeta debe contener exactamente 16 digitos");
      }
    } else if (body.metodo_pago === "BOLETA") {
      if (!body.codigo_operacion || body.codigo_operacion.trim().length < 6) {
        throw new Error("El codigo de operacion bancaria de la boleta es invalido o ilegible");
      }
    } else {
      throw new Error("Modalidad de pago no soportada por la tesoreria digital");
    }

    const pagoExitoso = await this.tributariaRepository.actualizarEstadoPago(idDeuda);
    if (!pagoExitoso) {
      throw new Error("La deuda no existe o ya ha sido liquidada previamente");
    }

    return {
      transaccion_id: Math.floor(Math.random() * 90000000) + 10000000,
      resultado: "PAGO_EXITOSO",
      mensaje: "El pago simulado se ha procesado correctamente y ha sido registrado en el sistema tributario"
    };
  }
}

export default TributariaService;