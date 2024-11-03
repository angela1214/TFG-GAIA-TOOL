const pool = require("./database");

async function add(pn) {
  try {
    await pool.promise().query("INSERT INTO procesonegocio (nombre, descripcion, tipo, creador) VALUES (?,?,?,?)",
    [
      pn.nombre,
      pn.descripcion,
      pn.tipo,
      pn.creador
    ]
    ); 
  } catch (error) {
    throw(error);
  }
}

async function get(nombre) {
  try {
    var pn = await pool.promise().query("SELECT * FROM procesonegocio p WHERE p.nombre = ?", nombre);
    return pn[0][0]; 
  } catch (error) {
    throw(error);
  }
}

async function getId(nombre) {
  try {
    var proc_neg = await pool.promise().query("SELECT id FROM procesonegocio p WHERE p.nombre = ?", nombre);
    return proc_neg[0][0].id;
  } catch (error) {
    throw(error);
  }
}

async function getCopiaPnId(nombre, auditoriaId) {
  try {
    let pn = await pool.promise().query("SELECT id FROM copiasprocesonegocio p WHERE p.nombre = ? AND p.auditoria = ?", [nombre, auditoriaId]);
    return pn[0][0].id;
  } catch (error) {
    throw(error);
  }
}

async function getById(id) {
  try {
    var pn = await pool.promise().query("SELECT * FROM procesonegocio WHERE id = ?", id);
    return pn[0][0]; 
  } catch (error) {
    throw(error);
  }
}

async function getCopiaById(id) {
  try {
    var pn = await pool.promise().query("SELECT * FROM copiasprocesonegocio WHERE id = ?", id);
    return pn[0][0]; 
  } catch (error) {
    throw(error);
  }
}

async function getAll() {
  try {
    let pn = await pool.promise().query("SELECT * FROM procesonegocio");
    return pn[0]; 
  } catch (error) {
    throw(error);
  }
}

async function remove(nombre) {
  try {
    let eliminar = await pool.promise().query("DELETE FROM procesonegocio WHERE nombre = ?", nombre);
    return eliminar; 
  } catch (error) {
    throw(error);
  }
}

async function editar(procesonegocio, id) {
  try {
    let editado = await pool.promise().query(
      "UPDATE procesonegocio SET nombre = ?, descripcion = ?, tipo = ?, creador = ? WHERE id = ?",
      [
        procesonegocio.nombre,
        procesonegocio.descripcion,
        procesonegocio.tipo,
        procesonegocio.creador,
        id
      ]
    );
    return editado[0];
  } catch (error) {
    throw error;
  }
}

module.exports = {
  add,
  get,
  getId,
  getAll,
  remove,
  editar,
  getById,
  getCopiaPnId,
  getCopiaById,
}