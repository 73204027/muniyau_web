import BaseRepository from "./BaseRepository.js";
import pool from "../db.js";

class TributariaRepository extends BaseRepository {
  constructor() {
    super();
    this.pool = pool;
  }

  async getDashboardStats() {
    const sql = `
      SELECT 
        COUNT(*) as total_deudas_registradas,
        SUM(CASE WHEN estado_pago = 1 THEN monto_total ELSE 0 END) as total_recaudado,
        SUM(CASE WHEN estado_pago = 0 THEN monto_total ELSE 0 END) as total_pendiente,
        SUM(mora) as total_moras_acumuladas,
        COUNT(DISTINCT id_usuario) as total_contribuyentes_afectados
      FROM deudas_tributarias
    `;
    const [rows] = await this.pool.query(sql);
    return rows[0];
  }

  async getRiesgoImpagoAlto(limite) {
    const sql = `
      SELECT 
        d.id_deuda,
        d.codigo_contribuyente,
        d.tributo_municipal,
        d.monto_total,
        d.probabilidad_impago_ml,
        u.numero_documento AS dni,
        CONCAT(u.nombres, ' ', u.apellido_paterno, ' ', u.apellido_materno) AS contribuyente
      FROM deudas_tributarias d
      INNER JOIN usuarios u ON d.id_usuario = u.id_usuario
      WHERE d.estado_pago = 0
      ORDER BY d.probabilidad_impago_ml DESC
      LIMIT ?
    `;
    const [rows] = await this.pool.query(sql, [limite]);
    return rows;
  }

  async getDeudasParaPrediccion() {
    const sql = `
      SELECT
        d.id_deuda,
        d.monto_total,
        d.mora,
        d.anno_deuda,
        d.cod_tributo,
        d.tributo_municipal,
        u.id_tipo_documento,
        GREATEST(YEAR(CURDATE()) - d.anno_deuda, 0) AS antiguedad_anios,
        CASE WHEN u.id_tipo_documento = 6 THEN 1 ELSE 0 END AS es_persona_juridica,
        CASE 
          WHEN d.cod_tributo = 'ARB' OR d.tributo_municipal LIKE '%Arbitrios%' THEN 1
          ELSE 0
        END AS es_arbitrio
      FROM deudas_tributarias d
      INNER JOIN usuarios u ON d.id_usuario = u.id_usuario
    `;

    const [rows] = await this.pool.query(sql);
    return rows;
  }

  async actualizarProbabilidadImpago(idDeuda, probabilidad) {
    await this.pool.query(
      `
      UPDATE deudas_tributarias
      SET probabilidad_impago_ml = ?
      WHERE id_deuda = ?
      `,
      [probabilidad, idDeuda]
    );
  }

  async getDeudasPorUsuario(idUsuario) {
    const sql = `
      SELECT * FROM deudas_tributarias 
      WHERE id_usuario = ? 
      ORDER BY anno_deuda DESC, estado_pago ASC
    `;
    const [rows] = await this.pool.query(sql, [idUsuario]);
    return rows;
  }

  async actualizarEstadoPago(idDeuda) {
    const sql = `
      UPDATE deudas_tributarias 
      SET estado_pago = 1 
      WHERE id_deuda = ? AND estado_pago = 0
    `;
    const [result] = await this.pool.query(sql, [idDeuda]);
    return result.affectedRows > 0;
  }
}

export default TributariaRepository;