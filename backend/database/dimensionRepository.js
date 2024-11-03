const pool = require("./database");

async function add(name) {
  try {
    const result = await pool.promise().query("INSERT INTO dimension (name) VALUES (?)", name);
    return result.insertId;
  } catch (error) {
    throw(error);
  }
}

async function get(name) {
  try {
    var dimension = await pool.promise().query("SELECT * FROM dimension d WHERE d.name = ?", name);
    console.log(dimension); // QUTIAR LUEGO
    return dimension[0][0]; // devuelve la dimension entera
  } catch (error) {
    throw(error);
  }
}

async function getId(name) {
  try {
    var dimension = await pool.promise().query("SELECT id FROM dimension d WHERE d.name = ?", name);
    return dimension[0][0].id; // devuelve el id de la dimension
  } catch (error) {
    throw(error);
  }
}

async function getAll() {
  try {
    let dimension = await pool.promise().query("SELECT * FROM dimension");
    return dimension[0]; // coge todas las dimensiones
  } catch (error) {
    throw(error);
  }
}

async function remove(name) {
  try {
    let removed = await pool.promise().query("DELETE FROM dimension WHERE name = ?", name);
    console.log(removed) // QUITAR LUEGO
    return removed; 
  } catch (error) {
    throw(error);
  }
}

async function edit(dimension, id) {
  try {
    let editado = await pool.promise().query(
      "UPDATE dimension SET nombre = ?, creador = ? WHERE id = ?",
      [
        dimension.nombre,
        dimension.creador,
        id
      ]
    );
    return editado[0];
  } catch (error) {
    throw error;
  }
}

module.exports = { add, get, getAll, remove, edit, getId }