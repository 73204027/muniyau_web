import AdminService from "../services/AdminService.js";

class AdminController {
  constructor() {
    this.adminService = new AdminService();
  }

  async GetLogs(req, res) {
    try {
      const idAdmin = req.headers["x-user-id"] || 1;
      const ip = req.ip || "127.0.0.1";
      const logs = await this.adminService.consultarLogsAuditoria(idAdmin, ip);
      res.status(200).json(logs);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async GetUsuarios(req, res) {
    try {
      const usuarios = await this.adminService.listarUsuariosSistema();
      res.status(200).json(usuarios);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async ToggleEstadoUsuario(req, res) {
    try {
      const idAdmin = req.headers["x-user-id"] || 1;
      const ip = req.ip || "127.0.0.1";
      const { idUsuario, estado } = req.body;
      const resultado = await this.adminService.modificarEstadoCuenta(idAdmin, idUsuario, estado, ip);
      res.status(200).json(resultado);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async AssignArea(req, res) {
    try {
      const idAdmin = req.headers["x-user-id"] || 1;
      const ip = req.ip || "127.0.0.1";
      const { idUsuario, idArea } = req.body;
      const resultado = await this.adminService.reasignarAreaFuncionario(idAdmin, idUsuario, idArea, ip);
      res.status(200).json(resultado);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

export default AdminController;