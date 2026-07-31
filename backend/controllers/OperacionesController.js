import OperacionesService from "../services/OperacionesService.js";

class OperacionesController {
  constructor() {
    this.operacionesService = new OperacionesService();
  }

  // --- BANDEJA EMPLEADOS ---
  async GetBandeja(req, res) {
    try {
      const idArea = req.headers["x-area-id"];
      const tramites = await this.operacionesService.obtenerBandejaEmpleado(idArea);
      res.status(200).json(tramites);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async ActualizarTramite(req, res) {
    try {
      const { idTramite, nuevoEstado, idUsuarioCiudadano } = req.body;
      const resultado = await this.operacionesService.avanzarTramite(idTramite, nuevoEstado, idUsuarioCiudadano);
      res.status(200).json(resultado);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // --- NOTIFICACIONES ---
  async GetNotificaciones(req, res) {
    try {
      const notificaciones = await this.operacionesService.obtenerBandejaNotificaciones(req.params.idUsuario);
      res.status(200).json(notificaciones);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async MarcarNotificacionesLeidas(req, res) {
    try {
      const resultado = await this.operacionesService.limpiarNotificaciones(req.params.idUsuario);
      res.status(200).json(resultado);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // --- MOCK MINSA ---
  async ConsultarMinsa(req, res) {
    try {
      const { idTipo, numero } = req.params;
      const datos = this.operacionesService.consultarMinsaMock(idTipo, numero);
      res.status(200).json(datos);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

export default OperacionesController;