import express from "express";
import cors from "cors";
import usuariosRoutes from "./routes/usuarios.js";
import tramitesRoutes from "./routes/tramites.js";
import tributariaRoutes from "./routes/tributaria.js";
import operacionesRoutes from "./routes/operaciones.js";
import TributariaService from "./services/TributariaService.js";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use("/api/usuarios", usuariosRoutes);
app.use("/api/tramites", tramitesRoutes);
app.use("/api/tributaria", tributariaRoutes);
app.use("/api/operaciones", operacionesRoutes);

app.get("/", (req, res) => {
  res.json({ status: "success", message: "API Municipalidad Provincial Funcionando..." });
});

const iniciarServidor = async () => {
  try {
    console.log("[BOOT] Iniciando servidor de la API municipal...");
    console.log("[BOOT] Cargando motor ML local para riesgo de impago...");
    
    const tributariaService = new TributariaService();

    console.log("[BOOT] Recalculando puntajes ML de impago sobre la base local...");
    const resultado = await tributariaService.recalcularRiesgoImpago();

    console.log(
      `[BOOT] Recalculo ML completado. Deudas procesadas: ${resultado.procesadas}`
    );
    console.log("[BOOT] Levantando servidor Express...");

    app.listen(PORT, () => {
      console.log(`Servidor escuchando en http://localhost:${PORT}`);
      console.log("[BOOT] API lista para operar.");
    });
  } catch (error) {
    console.error("[FATAL] Error inicializando el recalculo ML:", error);
    process.exit(1);
  }
};

iniciarServidor();