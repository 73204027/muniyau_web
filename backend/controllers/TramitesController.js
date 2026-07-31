import TramitesService from "../services/TramitesService.js";

class TramitesController {
  constructor() {
    this.tramitesService = new TramitesService();
  }

  async CrearTramite(req, res) {
    try {
      const resultado = await this.tramitesService.procesarNuevoTramite(req.body, req.files);
      res.status(201).json({ status: "success", data: resultado });
    } catch (error) {
      res.status(400).json({ status: "error", error: error.message });
    }
  }
}

export default TramitesController;