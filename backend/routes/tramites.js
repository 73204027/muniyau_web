import express from "express";
import multer from "multer";
import path from "path";
import TramitesController from "../controllers/TramitesController.js";

const router = express.Router();
const tramitesController = new TramitesController();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 } 
});

router.post("/nuevo", upload.array('documentos', 3), (req, res) => tramitesController.CrearTramite(req, res));

export default router;