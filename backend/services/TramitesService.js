import TramitesRepository from "../repositories/TramitesRepository.js";
import UsuariosRepository from "../repositories/UsuariosRepository.js";
import MLService from "./MLService.js";
import MLPreprocessingService from "./MLPreprocessingService.js";
import crypto from "crypto";

class TramitesService {
  constructor() {
    this.tramitesRepository = new TramitesRepository();
    this.usuariosRepository = new UsuariosRepository();
    this.mlService = new MLService();
  }

  generarCodigoSeguimiento(idArea) {
    const randomStr = crypto.randomBytes(3).toString('hex').toUpperCase();
    return `TRM-${idArea}-${Date.now().toString().slice(-4)}-${randomStr}`;
  }

  calcularEdad(fechaNacimiento) {
    if (!fechaNacimiento) return null;

    const nacimiento = new Date(fechaNacimiento);
    const hoy = new Date();

    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mesActual = hoy.getMonth();
    const mesNacimiento = nacimiento.getMonth();

    if (mesActual < mesNacimiento || (mesActual === mesNacimiento && hoy.getDate() < nacimiento.getDate())) {
      edad--;
    }

    return edad;
  }

  async procesarNuevoTramite(body, files) {
    if (!body.id_usuario_solicitante || !body.id_catalogo || !body.id_area) {
      throw new Error("Estructura de payload invalida. Faltan identificadores de area o catalogo.");
    }

    const idUsuarioSolicitante = parseInt(body.id_usuario_solicitante, 10);
    const idCatalogo = parseInt(body.id_catalogo, 10);
    const areaId = parseInt(body.id_area, 10);

    const complejidadBase = parseFloat(body.complejidad_base) || 1.0;
    const diasVencimiento = parseInt(body.dias_para_vencimiento, 10) || 30;
    const impacto = parseInt(body.impacto_economico_legal, 10) || 0;

    const usuario = await this.usuariosRepository.getFechaNacimientoById(idUsuarioSolicitante);
    if (!usuario) {
      throw new Error("No se encontró el usuario solicitante.");
    }

    const edad = this.calcularEdad(usuario.fecha_nacimiento);
    const esVulnerable = edad !== null && edad >= 65 ? 1 : 0;

    const features = [
      complejidadBase,
      diasVencimiento,
      impacto,
      esVulnerable
    ];

    const normalizedFeatures = MLPreprocessingService.normalizeTramite(features);

    let prioridadMl = 0.5;
    try {
      console.log("[TRAMITES-ML] Preparando features para el modelo local ONNX...");
      console.log("[TRAMITES-ML] Features crudas:", features);
      console.log("[TRAMITES-ML] Features normalizadas:", normalizedFeatures);
      prioridadMl = await this.mlService.predictPrioridad(normalizedFeatures);
      console.log(`[TRAMITES-ML] Prioridad calculada por ONNX: ${prioridadMl}`);
    } catch (mlError) {
      console.warn("ADVERTENCIA: Motor ONNX inactivo o modelo no encontrado. Aplicando heuristica base.");
    }

    const codigoSeguimiento = this.generarCodigoSeguimiento(areaId);

    const documentos = files
      ? files.map(file => ({
          tipo_archivo: file.mimetype === 'application/pdf' ? 'PDF' : 'IMAGEN',
          ruta_almacenamiento: file.path
        }))
      : [];

    const data = {
      codigo_seguimiento: codigoSeguimiento,
      id_usuario_solicitante: idUsuarioSolicitante,
      id_catalogo: idCatalogo,
      prioridad_ml: prioridadMl,
      dias_para_vencimiento: diasVencimiento,
      impacto_economico_legal: impacto,
      es_vulnerable: esVulnerable,
      documentos: documentos
    };

    return await this.tramitesRepository.create(data);
  }
}

export default TramitesService;