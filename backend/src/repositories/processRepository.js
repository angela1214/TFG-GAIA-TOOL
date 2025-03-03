const pool = require("../config/databaseApp");


async function getAll() {
  try {
    let results = await pool.promise().query("SELECT * FROM businessprocess");
    return results[0]; 
  } catch (error) {
    throw(error);
  }
}

async function add(process) {
  try {
    await pool.promise().query("INSERT INTO businessprocess (name, type, map, responsible) VALUES (?,?,?,?)",
    [
      process.name,
      process.type,
      process.map,
      process.responsible
    ]
    ); 
  } catch (error) {
    throw(error);
  }
}


async function get(nombre) {
  try {
    var pn = await pool.promise().query("SELECT * FROM businessprocess p WHERE p.nombre = ?", nombre);
    return pn[0][0]; 
  } catch (error) {
    throw(error);
  }
}

async function getId(nombre) {
  try {
    var proc_neg = await pool.promise().query("SELECT id FROM businessprocess p WHERE p.nombre = ?", nombre);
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
    var pn = await pool.promise().query("SELECT * FROM businessprocess WHERE id = ?", id);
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

async function remove(nombre) {
  try {
    let eliminar = await pool.promise().query("DELETE FROM businessprocess WHERE nombre = ?", nombre);
    return eliminar; 
  } catch (error) {
    throw(error);
  }
}

async function editar(businessprocess, id) {
  try {
    let editado = await pool.promise().query(
      "UPDATE businessprocess SET nombre = ?, descripcion = ?, tipo = ?, creador = ? WHERE id = ?",
      [
        businessprocess.nombre,
        businessprocess.descripcion,
        businessprocess.tipo,
        businessprocess.creador,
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