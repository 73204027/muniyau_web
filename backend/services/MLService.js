import * as ort from "onnxruntime-node";
import path from "path";

class MLService {

  constructor() {
    this.prioridadSession = null;
    this.impagoSession = null;
    this.prioridadModelPath = path.resolve("models", "prioridad_tramites.onnx");
    this.impagoModelPath = path.resolve("models", "riesgo_impago.onnx");

    console.log("[ML] Modelos locales configurados:");
    console.log(`[ML] - Trámites: ${this.prioridadModelPath}`);
    console.log(`[ML] - Impago:   ${this.impagoModelPath}`);
  }

  async initialize() {
    if (!this.prioridadSession) {
      console.log("[ML] Cargando modelo local ONNX de prioridad de trámites...");
      this.prioridadSession = await ort.InferenceSession.create(this.prioridadModelPath);
      console.log("[ML] Modelo de trámites cargado correctamente.");
    }

    if (!this.impagoSession) {
      console.log("[ML] Cargando modelo local ONNX de riesgo de impago...");
      this.impagoSession = await ort.InferenceSession.create(this.impagoModelPath);
      console.log("[ML] Modelo de riesgo de impago cargado correctamente.");
    }
  }

  async predictPrioridad(features) {
    await this.initialize();

    const inputName = this.prioridadSession.inputNames[0];
    const outputName = this.prioridadSession.outputNames[0];

    const tensor = new ort.Tensor('float32', Float32Array.from(features), [1, features.length]);
    const feeds = { [inputName]: tensor };

    const results = await this.prioridadSession.run(feeds);
    return results[outputName].data[0];
  }

  async predictImpago(features) {

    await this.initialize();

    const inputName =
      this.impagoSession.inputNames[0];

    const outputName =
      this.impagoSession.outputNames[0];

    const tensor = new ort.Tensor(
      "float32",
      Float32Array.from(features),
      [1, features.length]
    );

    const result =
      await this.impagoSession.run({
        [inputName]: tensor
      });

    return result[outputName].data[0];
  }
}

export default MLService;