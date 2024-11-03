const pool = require("./database");

async function add(fc) {
  try {
    await pool.promise().query("INSERT INTO factorcritico (nombre, dimension, creador) VALUES (?,?,?)",
    [
      fc.nombre,
      fc.dimension,
      fc.creador,
    ]
    ); 
  } catch (error) {
    throw(error);
  }
}

async function get(nombre) {
  try {
    var fc = await pool.promise().query("SELECT * FROM factorcritico d WHERE d.nombre = ?", nombre);
    return fc[0][0]; 
  } catch (error) {
    throw(error);
  }
}

async function getAll() {
  try {
    let fc = await pool.promise().query("SELECT * FROM factorcritico");
    return fc[0]; 
  } catch (error) {
    throw(error);
  }
}

async function remove(nombre) {
  try {
    let eliminar = await pool.promise().query("DELETE FROM factorcritico WHERE nombre = ?", nombre);
    return eliminar; 
  } catch (error) {
    throw(error);
  }
}

async function editar(fc, id) {
  try {
    let editado = await pool.promise().query(
      "UPDATE factorcritico SET nombre = ?, dimension = ?, creador = ? WHERE id = ?",
      [
        fc.nombre,
        fc.dimension,
        fc.creador,
        id
      ]
    );
    return editado[0];
  } catch (error) {
    throw error;
  }
}

async function getId(nombre) {
  try {
    let fc = await pool.promise().query("SELECT id FROM factorcritico f WHERE f.nombre = ?", nombre);
    return fc[0][0].id;
  } catch (error) {
    throw(error);
  }
}

async function getCopiaFcId(nombre, auditoriaId) {
  try {
    let fc = await pool.promise().query("SELECT id FROM copiasfactorcritico f WHERE f.nombre = ? AND f.auditoria = ?", [nombre, auditoriaId]);
    return fc[0][0].id;
  } catch (error) {
    throw(error);
  }
}

async function getById(id) {
  try {
    let fc = await pool.promise().query("SELECT * FROM factorcritico WHERE id = ?", id);
    return fc[0][0]; 
  } catch (error) {
    throw(error);
  }
}

async function getCopiaById(id) {
  try {
    let fc = await pool.promise().query("SELECT * FROM copiasfactorcritico WHERE id = ?", id);
    return fc[0][0]; 
  } catch (error) {
    throw(error);
  }
}

module.exports = {
  add,
  get,
  getAll,
  remove,
  editar,
  getById,
  getId,
  getCopiaFcId,
  getCopiaById
}