import BaseRepository from "./BaseRepository.js";
import pool from "../db.js";

class UsuariosRepository extends BaseRepository {
  constructor() {
    super();
    this.pool = pool;
  }
  
  async getUsuarioLogin(correo) {
    const sql = `
      SELECT u.id_usuario, u.id_rol, u.id_area, u.id_tipo_documento, u.numero_documento, u.nombres, u.apellido_paterno, u.correo, u.password_hash, r.nombre as rol_nombre
      FROM usuarios u
      INNER JOIN roles r ON u.id_rol = r.id_rol
      WHERE u.correo = ? AND u.estado = 1
    `;
    const [rows] = await this.pool.query(sql, [correo]);
    return rows[0] || null;
  }

  async getByDocumento(idTipoDocumento, numeroDocumento) {
    const [rows] = await this.pool.query(
      "SELECT * FROM usuarios WHERE id_tipo_documento = ? AND numero_documento = ?",
      [idTipoDocumento, numeroDocumento]
    );
    return rows[0] || null;
  }

  async getMockEntidadExterna(idTipoDocumento, numeroDocumento) {
    const [rows] = await this.pool.query(
      "SELECT * FROM mock_entidades_externas WHERE id_tipo_documento = ? AND numero_documento = ?",
      [idTipoDocumento, numeroDocumento]
    );
    return rows[0] || null;
  }

  async getFechaNacimientoById(idUsuario) {
    const [rows] = await this.pool.query(
      "SELECT fecha_nacimiento FROM usuarios WHERE id_usuario = ?",
      [idUsuario]
    );
    return rows[0] || null;
  }
  
  async create(data) {
    const [result] = await this.pool.query(
      `INSERT INTO usuarios 
      (id_rol, id_area, id_tipo_documento, numero_documento, nombres, apellido_paterno, apellido_materno, fecha_nacimiento, direccion, celular, correo, password_hash) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.id_rol, data.id_area, data.id_tipo_documento, data.numero_documento, 
        data.nombres, data.apellido_paterno, data.apellido_materno, 
        data.fecha_nacimiento, data.direccion, data.celular, 
        data.correo, data.password_hash
      ]
    );
    return { id_usuario: result.insertId, ...data };
  }
}

export default UsuariosRepository;