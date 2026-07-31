class MLPreprocessingService {
  static normalizeTramite(features) {
    const mean = [2.64566977, 8.0303125, 0.430625, 0.2603125];
    const scale = [1.08544568, 7.70389633, 0.49516372, 0.43880508];
    return features.map((value, index) => (value - mean[index]) / scale[index]);
  }

  static normalizeImpago(features) {
    const mean = [2.50437500, 2930.82597, 670.504444, 0.1603125, 0.4575];
    const scale = [1.70769753, 1746.45809, 651.812471, 0.366895629, 0.498190476];
    return features.map((value, index) => (value - mean[index]) / scale[index]);
  }
}

export default MLPreprocessingService;