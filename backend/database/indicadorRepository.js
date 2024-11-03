const pool = require("./database");

async function add(ind) {
  try {
    await pool.promise().query("INSERT INTO indicador (nombre, valorIdeal, descripcion, nivelReferencia, dimension, creador) VALUES (?,?,?,?,?,?)",
    [
      ind.nombre,
      ind.valorIdeal,
      ind.descripcion,
      ind.nivelReferencia,
      ind.dimension,
      ind.creador,
    ]
    ); 
  } catch (error) {
    throw(error);
  }
}

async function get(nombre) {
  try {
    var ind = await pool.promise().query("SELECT * FROM indicador i WHERE i.nombre = ?", nombre);
    return ind[0][0]; 
  } catch (error) {
    throw(error);
  }
}

async function getAll() {
  try {
    let ind = await pool.promise().query("SELECT * FROM indicador");
    return ind[0]; 
  } catch (error) {
    throw(error);
  }
}

async function remove(nombre) {
  try {
    let eliminar = await pool.promise().query("DELETE FROM indicador WHERE nombre = ?", nombre);
    return eliminar; 
  } catch (error) {
    throw(error);
  }
}

async function editar(indicador, id) {
  try {
    let editado = await pool.promise().query(
      "UPDATE indicador SET nombre = ?, valorIdeal = ?, descripcion = ?, nivelReferencia = ?, dimension = ?, creador = ? WHERE id = ?",
      [
        indicador.nombre,
        indicador.valorIdeal,
        indicador.descripcion,
        indicador.nivelReferencia,
        indicador.dimension,
        indicador.creador,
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
    var ind = await pool.promise().query("SELECT id FROM indicador i WHERE i.nombre = ?", nombre);
    return ind[0][0].id;
  } catch (error) {
    throw(error);
  }
}
  
async function getById(id) {
  try {
      var ind = await pool.promise().query("SELECT * FROM indicador WHERE id = ?", id);
      return ind[0][0]; 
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
  getId,
  getById,
}