import AdminRepository from "../repositories/AdminRepository.js";

class AdminService {
  constructor() {
    this.adminRepository = new AdminRepository();
  }

  async guardarLog(idUsuario, accion, detalle, req) {
    const ip = req.ip;
    const userAgent = req.headers['user-agent'];
    const uri = req.originalUrl;
    
    return await this.adminRepository.registrarEvento(
      idUsuario, 
      accion, 
      `URI: ${uri} | Detalle: ${detalle} | UA: ${userAgent}`, 
      ip
    );
  }

  async consultarLogsAuditoria(idAdmin, ip) {
    const logs = await this.adminRepository.obtainTodosLosLogs();
    await this.adminRepository.registrarEvento(idAdmin, "CONSULTA_LOGS", "El administrador accedio al historial global de auditoria", ip);
    return logs;
  }

  async listarUsuariosSistema() {
    return await this.adminRepository.obtenerTodosLosUsuarios();
  }

  async modificarEstadoCuenta(idAdmin, idUsuarioTarget, nuevoEstadoRaw, ip) {
    const idTarget = parseInt(idUsuarioTarget, 10);
    const estado = parseInt(nuevoEstadoRaw, 10);

    if (Number.isNaN(idTarget) || idTarget <= 0) {
      throw new Error("ID de usuario invalido para la operacion");
    }
    if (estado !== 0 && estado !== 1) {
      throw new Error("El estado proporcionado debe ser 0 (Inactivo) o 1 (Activo)");
    }
    if (idAdmin === idTarget) {
      throw new Error("Un administrador no puede desactivar su propia cuenta");
    }

    const exito = await this.adminRepository.actualizarEstadoUsuario(idTarget, estado);
    if (!exito) {
      throw new Error("No se pudo actualizar la cuenta seleccionada");
    }

    await this.adminRepository.registrarEvento(
      idAdmin, 
      "MODIFICACION_ESTADO_USUARIO", 
      `Se altero el estado del usuario ID ${idTarget} a valor: ${estado}`, 
      ip
    );
    return { status: "success", modificado: idTarget };
  }

  async reasignarAreaFuncionario(idAdmin, idUsuarioTarget, idAreaRaw, ip) {
    const idTarget = parseInt(idUsuarioTarget, 10);
    const idArea = idAreaRaw ? parseInt(idAreaRaw, 10) : null;

    if (Number.isNaN(idTarget) || idTarget <= 0) {
      throw new Error("ID de empleado invalido");
    }

    const exito = await this.adminRepository.actualizarAreaEmpleado(idTarget, idArea);
    if (!exito) {
      throw new Error("No se pudo reasignar el area. Verifique que el usuario posea el rol de funcionario.");
    }

    await this.adminRepository.registrarEvento(
      idAdmin,
      "REASIGNACION_AREA",
      `Se reasigno al funcionario ID ${idTarget} al area municipal ID ${idArea}`,
      ip
    );
    return { status: "success", reasignado: idTarget };
  }
}

export default AdminService;