const pool = require("../config/databaseInd");

async function getAll() {
  try {
    let ind = await pool.promise().query("SELECT * FROM indicator");
    return ind[0]; 
  } catch (error) {
    throw(error);
  }
}

async function add(ind) {
  try {
    await pool.promise().query("INSERT INTO indicator (name, dimension, formula, goal, measure, frequency, level) VALUES (?,?,?,?,?,?,?)",
    [
      ind.name,
      ind.dimension,
      ind.formula,
      ind.goal,
      ind.measure,
      ind.frequency,
      ind.level
    ]
    ); 
  } catch (error) {
    throw(error);
  }
}

async function getByName(name) {
  try {
    var ind = await pool.promise().query("SELECT * FROM indicator i WHERE i.name = ?", name);
    return ind[0][0]; 
  } catch (error) {
    throw(error);
  }
}

async function remove(id) {
  try {
    let eliminar = await pool.promise().query("DELETE FROM indicator WHERE id = ?", id);
    return eliminar; 
  } catch (error) {
    throw(error);
  }
}

async function update(indicator, id) {
  try {
    let editado = await pool.promise().query(
      "UPDATE indicator SET name = ?, dimension = ?, formula = ?, goal = ?, measure = ?, frequency = ?, level = ? WHERE id = ?",
      [
        indicator.name,
        indicator.dimension,
        indicator.formula,
        indicator.goal,
        indicator.measure,
        indicator.frequency,
        indicator.level,
        indicator.id
      ]
    );
    return editado[0];
  } catch (error) {
    throw error;
  }
}

// async function getId(name) {
//   try {
//     var ind = await pool.promise().query("SELECT id FROM indicator i WHERE i.name = ?", name);
//     return ind[0][0].id;
//   } catch (error) {
//     throw(error);
//   }
// }
  
async function getById(id) {
  try {
      var ind = await pool.promise().query("SELECT * FROM indicator WHERE id = ?", id);
      return ind[0][0]; 
  } catch (error) {
      throw(error);
  }
}

module.exports = {
  add,
  getAll,
  getById,
  getByName,
  update,
  remove,
}
// module.exports = {
//   add,
//   get,
//   getAll,
//   remove,
//   editar,
//   getId,
//   getById,
// }