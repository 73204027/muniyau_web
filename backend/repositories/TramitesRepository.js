import BaseRepository from "./BaseRepository.js";
import pool from "../db.js";

class TramitesRepository extends BaseRepository {
  constructor() {
    super();
    this.pool = pool;
  }

  async create(data) {
    const connection = await this.pool.getConnection();
    try {
      await connection.beginTransaction();

      const esVulnerable = typeof data.es_vulnerable === "number" ? data.es_vulnerable : 0;

      const [tramiteResult] = await connection.query(
        `INSERT INTO tramites 
        (codigo_seguimiento, id_usuario_solicitante, id_catalogo, prioridad_ml, dias_para_vencimiento, impacto_economico_legal, es_vulnerable) 
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          data.codigo_seguimiento,
          data.id_usuario_solicitante,
          data.id_catalogo,
          data.prioridad_ml,
          data.dias_para_vencimiento,
          data.impacto_economico_legal || 0,
          esVulnerable
        ]
      );

      const idTramite = tramiteResult.insertId;

      if (data.documentos && data.documentos.length > 0) {
        for (const doc of data.documentos) {
          await connection.query(
            `INSERT INTO documentos_adjuntos (id_tramite, tipo_archivo, ruta_almacenamiento) VALUES (?, ?, ?)`,
            [idTramite, doc.tipo_archivo, doc.ruta_almacenamiento]
          );
        }
      }

      await connection.commit();
      return { id_tramite: idTramite, codigo_seguimiento: data.codigo_seguimiento };
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }
}

export default TramitesRepository;