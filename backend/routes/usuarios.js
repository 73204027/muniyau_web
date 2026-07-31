import express from "express";
import UsuariosController from "../controllers/UsuariosController.js";

const router = express.Router();
const usuariosController = new UsuariosController();

router.get("/externo/:idTipo/:numero", (req, res) => usuariosController.ConsultarEntidad(req, res));
router.post("/registrar", (req, res) => usuariosController.Registrar(req, res));
router.post("/login", (req, res) => usuariosController.Login(req, res));

export default router;