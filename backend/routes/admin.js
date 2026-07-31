import express from "express";
import AdminController from "../controllers/AdminController.js";

const router = express.Router();
const adminController = new AdminController();

const adminGuard = (req, res, next) => {
  const rol = req.headers["x-user-role"];
  if (rol !== "ADMIN") {
    return res.status(403).json({ error: "Acceso denegado. Se requieren privilegios de administrador del sistema." });
  }
  next();
};

router.use(adminGuard);

router.get("/logs", (req, res) => adminController.GetLogs(req, res));
router.get("/usuarios", (req, res) => adminController.GetUsuarios(req, res));
router.post("/usuarios/toggle-estado", (req, res) => adminController.ToggleEstadoUsuario(req, res));
router.post("/usuarios/asignar-area", (req, res) => adminController.AssignArea(req, res));

export default router;