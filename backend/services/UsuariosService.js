import UsuariosRepository from "../repositories/UsuariosRepository.js";

class UsuariosService {
  constructor() {
    this.usuariosRepository = new UsuariosRepository();
  }

  async consultarEntidad(idTipo, numero) {
    const tipo = parseInt(idTipo, 10);
    const num = numero ? numero.trim() : "";

    if (tipo === 1 && num.length !== 8) throw new Error("El DNI debe contener exactamente 8 digitos.");
    if (tipo === 2 && num.length !== 11) throw new Error("El RUC debe contener exactamente 11 digitos.");

    const entidad = await this.usuariosRepository.getMockEntidadExterna(tipo, num);
    if (!entidad) throw new Error("No se encontraron registros vigentes para el documento provisto.");
    return entidad;
  }

  async registrarCiudadano(body) {
    const idTipo = parseInt(body.id_tipo_documento, 10);
    const numeroDoc = body.numero_documento ? body.numero_documento.trim() : "";

    const usuarioExistente = await this.usuariosRepository.getByDocumento(idTipo, numeroDoc);
    if (usuarioExistente) throw new Error("El numero de documento ya se encuentra registrado.");

    const datosOficiales = await this.usuariosRepository.getMockEntidadExterna(idTipo, numeroDoc);
    if (!datosOficiales) throw new Error("Inconsistencia: El documento no figura en el padron oficial externo.");

    const data = {
      id_rol: 1, 
      id_area: null,
      id_tipo_documento: idTipo,
      numero_documento: numeroDoc,
      nombres: datosOficiales.razon_social_o_nombres,
      apellido_paterno: datosOficiales.apellido_paterno,
      apellido_materno: datosOficiales.apellido_materno,
      fecha_nacimiento: datosOficiales.fecha_constitucion_nacimiento,
      direccion: body.direccion ? body.direccion.trim() : datosOficiales.direccion_fiscal,
      celular: body.celular ? body.celular.trim() : "",
      correo: body.correo.trim(),
      password_hash: body.password 
    };

    return await this.usuariosRepository.create(data);
  }

  async login(correo, password) {
    if (!correo || !password) throw new Error("Credenciales incompletas");
    const usuario = await this.usuariosRepository.getUsuarioLogin(correo.trim());
    if (!usuario) throw new Error("El correo no figura registrado en el padron local.");
    if (usuario.password_hash !== password) throw new Error("Contraseña incorrecta.");
    delete usuario.password_hash;
    return { ...usuario, token: "session_token_xyz" };
  }
}

export default UsuariosService;