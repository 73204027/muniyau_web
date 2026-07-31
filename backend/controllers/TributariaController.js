import TributariaService from "../services/TributariaService.js";

class TributariaController {
  constructor() {
    this.tributariaService = new TributariaService();
  }

  async GetDashboardStats(req, res) {
    try {
      const stats = await this.tributariaService.obtenerEstadisticasGenerales();
      res.status(200).json(stats);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async GetRiesgoImpago(req, res) {
    try {
      const deudores = await this.tributariaService.obtenerCiudadanosDeAltoRiesgo(req.query.limite);
      res.status(200).json(deudores);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async GetMisDeudas(req, res) {
    try {
      const deudas = await this.tributariaService.obtenerEstadoCuentaUsuario(req.params.idUsuario);
      res.status(200).json(deudas);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async ProcesarPago(req, res) {
    try {
      const resultado = await this.tributariaService.procesarSimulacionPago(req.body);
      res.status(200).json(resultado);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

export default TributariaController;