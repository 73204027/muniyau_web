import express from "express";
import OperacionesController from "../controllers/OperacionesController.js";

const router = express.Router();
const operacionesController = new OperacionesController();

router.get("/bandeja", (req, res) => operacionesController.GetBandeja(req, res));
router.post("/bandeja/actualizar", (req, res) => operacionesController.ActualizarTramite(req, res));
router.get("/verificar/minsa/:idTipo/:numero", (req, res) => operacionesController.ConsultarMinsa(req, res));

router.get("/notificaciones/:idUsuario", (req, res) => operacionesController.GetNotificaciones(req, res));
router.put("/notificaciones/leidas/:idUsuario", (req, res) => operacionesController.MarcarNotificacionesLeidas(req, res));

export default router;