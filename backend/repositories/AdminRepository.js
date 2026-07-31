import BaseRepository from "./BaseRepository.js";
import pool from "../db.js";

class AdminRepository extends BaseRepository {
  constructor() {
    super();
    this.pool = pool;
  }

  async registrarEvento(idUsuario, accion, detalle, ipOrigen) {
    const sql = `
      INSERT INTO registro_eventos (id_usuario, accion, detalle, ip_origen)
      VALUES (?, ?, ?, ?)
    `;
    const [result] = await this.pool.query(sql, [idUsuario, accion, detalle, ipOrigen]);
    return result.insertId;
  }

  async obtenerTodosLosLogs() {
    const sql = `
      SELECT l.*, u.numero_documento, 
             TRIM(CONCAT_WS(' ', u.nombres, IFNULL(u.apellido_paterno, ''))) as usuario_nombre
      FROM registro_eventos l
      LEFT JOIN usuarios u ON l.id_usuario = u.id_usuario
      ORDER BY l.fecha_registro DESC
    `;
    const [rows] = await this.pool.query(sql);
    return rows;
  }

  async obtenerTodosLosUsuarios() {
    const sql = `
      SELECT u.id_usuario, u.id_rol, u.id_area, u.numero_documento, u.nombres, 
             u.apellido_paterno, u.apellido_materno, u.correo, u.estado, td.nombre as tipo_documento
      FROM usuarios u
      JOIN tipo_documento td ON u.id_tipo_documento = td.id_tipo_documento
      ORDER BY u.id_rol ASC, u.nombres ASC
    `;
    const [rows] = await this.pool.query(sql);
    return rows;
  }

  async actualizarEstadoUsuario(idUsuario, nuevoEstado) {
    const sql = `
      UPDATE usuarios
      SET estado = ?
      WHERE id_usuario = ?
    `;
    const [result] = await this.pool.query(sql, [nuevoEstado, idUsuario]);
    return result.affectedRows > 0;
  }

  async actualizarAreaEmpleado(idUsuario, idArea) {
    const sql = `
      UPDATE usuarios
      SET id_area = ?
      WHERE id_usuario = ? AND id_rol = 2
    `;
    const [result] = await this.pool.query(sql, [idArea, idUsuario]);
    return result.affectedRows > 0;
  }
}

export default AdminRepository;