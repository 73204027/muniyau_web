import BaseRepository from "./BaseRepository.js";
import pool from "../db.js";

class OperacionesRepository extends BaseRepository {
  constructor() {
    super();
    this.pool = pool;
  }

  async getTramitesPorArea(idArea) {
    const sql = `
      SELECT t.*, c.nombre_tramite, u.numero_documento, 
             TRIM(CONCAT_WS(' ', u.nombres, IFNULL(u.apellido_paterno, ''), IFNULL(u.apellido_materno, ''))) as ciudadano
      FROM tramites t
      JOIN catalogo_tramites c ON t.id_catalogo = c.id_catalogo
      JOIN usuarios u ON t.id_usuario_solicitante = u.id_usuario
      WHERE c.id_area = ?
      ORDER BY t.prioridad_ml DESC, t.fecha_creacion ASC
    `;
    const [rows] = await this.pool.query(sql, [idArea]);
    return rows;
  }

  async actualizarEstadoTramite(idTramite, nuevoEstado) {
    const sql = `UPDATE tramites SET estado_actual = ? WHERE id_tramite = ?`;
    const [result] = await this.pool.query(sql, [nuevoEstado, idTramite]);
    return result.affectedRows > 0;
  }

  async crearNotificacion(idUsuario, titulo, mensaje, tipo) {
    const sql = `INSERT INTO notificaciones (id_usuario, titulo, mensaje, tipo) VALUES (?, ?, ?, ?)`;
    const [result] = await this.pool.query(sql, [idUsuario, titulo, mensaje, tipo]);
    return result.insertId;
  }

  async getNotificaciones(idUsuario) {
    const sql = `SELECT * FROM notificaciones WHERE id_usuario = ? ORDER BY fecha_envio DESC LIMIT 20`;
    const [rows] = await this.pool.query(sql, [idUsuario]);
    return rows;
  }

  async marcarNotificacionesLeidas(idUsuario) {
    const sql = `UPDATE notificaciones SET leido = 1 WHERE id_usuario = ? AND leido = 0`;
    const [result] = await this.pool.query(sql, [idUsuario]);
    return result.affectedRows;
  }
}

export default OperacionesRepository;