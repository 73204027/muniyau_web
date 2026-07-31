import OperacionesRepository from "../repositories/OperacionesRepository.js";

class OperacionesService {
  constructor() {
    this.operacionesRepo = new OperacionesRepository();
  }

  async obtenerBandejaEmpleado(idAreaRaw) {
    const idArea = parseInt(idAreaRaw, 10);
    if (Number.isNaN(idArea) || idArea <= 0) throw new Error("Area de empleado invalida.");
    return await this.operacionesRepo.getTramitesPorArea(idArea);
  }

  async avanzarTramite(idTramiteRaw, nuevoEstado, idUsuarioCiudadano) {
    const idTramite = parseInt(idTramiteRaw, 10);
    if (Number.isNaN(idTramite)) throw new Error("ID de tramite invalido.");
    
    const estadosValidos = ['PENDIENTE', 'EN_REVISION', 'OBSERVADO', 'FINALIZADO', 'RECHAZADO'];
    if (!estadosValidos.includes(nuevoEstado)) throw new Error("Estado de transicion no permitido.");

    const actualizado = await this.operacionesRepo.actualizarEstadoTramite(idTramite, nuevoEstado);
    if (!actualizado) throw new Error("No se encontro el tramite especificado.");

    // Disparar notificacion automatica al ciudadano
    await this.operacionesRepo.crearNotificacion(
      idUsuarioCiudadano,
      "Actualizacion de Tramite",
      `Su tramite #${idTramite} ha cambiado al estado: ${nuevoEstado}`,
      nuevoEstado === 'FINALIZADO' ? 'EXITO' : (nuevoEstado === 'RECHAZADO' || nuevoEstado === 'OBSERVADO' ? 'ALERTA' : 'INFO')
    );

    return { status: "success", tramite: idTramite, estado: nuevoEstado };
  }

  async obtenerBandejaNotificaciones(idUsuarioRaw) {
    const idUsuario = parseInt(idUsuarioRaw, 10);
    if (Number.isNaN(idUsuario)) throw new Error("Usuario invalido");
    return await this.operacionesRepo.getNotificaciones(idUsuario);
  }

  async limpiarNotificaciones(idUsuarioRaw) {
    const idUsuario = parseInt(idUsuarioRaw, 10);
    const afectadas = await this.operacionesRepo.marcarNotificacionesLeidas(idUsuario);
    return { status: "success", marcadas: afectadas };
  }

  consultarMinsaMock(idTipo, numero) {
    const tipo = parseInt(idTipo, 10);
    if (tipo === 2) {
      throw new Error("Consulta denegada. Las personas jurídicas (RUC) no poseen historial clínico en MINSA.");
    }
    if (!numero || (tipo === 1 && numero.length !== 8)) {
      throw new Error("Formato de documento inválido para consulta sanitaria.");
    }
    
    return {
      documento: numero,
      seguro_activo: true,
      tipo_seguro: "SIS - Cobertura Total",
      ultima_atencion: "2025-11-12",
      grupo_sanguineo: "O+",
      alergias_registradas: "Ninguna"
    };
  }
}

export default OperacionesService;