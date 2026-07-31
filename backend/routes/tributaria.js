import express from "express";
import TributariaController from "../controllers/TributariaController.js";

const router = express.Router();
const tributariaController = new TributariaController();

router.get("/dashboard/estadisticas", (req, res) => tributariaController.GetDashboardStats(req, res));
router.get("/dashboard/riesgo-impago", (req, res) => tributariaController.GetRiesgoImpago(req, res));
router.get("/mis-deudas/:idUsuario", (req, res) => tributariaController.GetMisDeudas(req, res));
router.post("/pagar", (req, res) => tributariaController.ProcesarPago(req, res));

export default router;