import UsuariosService from "../services/UsuariosService.js";

class UsuariosController {
  constructor() {
    this.usuariosService = new UsuariosService();
  }

  async ConsultarEntidad(req, res) {
    try {
      const { idTipo, numero } = req.params;
      const datos = await this.usuariosService.consultarEntidad(idTipo, numero);
      res.status(200).json(datos);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async Registrar(req, res) {
    try {
      const nuevo = await this.usuariosService.registrarCiudadano(req.body);
      res.status(201).json(nuevo);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async Login(req, res) {
    try {
      const { correo, password } = req.body;
      const sesion = await this.usuariosService.login(correo, password);
      res.status(200).json(sesion);
    } catch (error) {
      res.status(401).json({ error: error.message });
    }
  }
}

export default UsuariosController;