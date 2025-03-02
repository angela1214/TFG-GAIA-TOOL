const pool = require("../config/databaseInd");

async function getAll() {
  try {
    var results = await pool.promise().query("SELECT * FROM indicator");
    console.log("\x1b[35m%s\x1b[0m",`[repository] Getting all indicators: ${JSON.stringify(results[0])}`);
    return results[0];
  } catch (error) {
    throw (error);
  }
}

async function getByName(name) {
  try {
    var results = await pool.promise().query("SELECT * FROM indicator i WHERE i.name = ?", [name]);
    if (results[0][0] != undefined){
      console.log("\x1b[35m%s\x1b[0m",`[repository] Getting indicator by name with id = ${JSON.stringify(results[0][0].id)}: ${JSON.stringify(results[0][0])}`);
    } else {
      console.log("\x1b[35m%s\x1b[0m",`[repository] Getting indicator by name doesn't exist`);
    }
    
    return results[0][0];
  } catch (error) {
    throw (error);
  }
}

async function getById(id) {
  try {
    var results = await pool.promise().query("SELECT * FROM indicator WHERE id = ?", id);
    console.log("\x1b[35m%s\x1b[0m",`[repository] Getting indicator by id = ${JSON.stringify(results[0][0].id)}: ${JSON.stringify(results[0][0])}`);
    return results[0][0];
  } catch (error) {
    throw (error);
  }
}

async function add(ind) {
  try {
    var results = await pool.promise().query("INSERT INTO indicator (name, dimension, formula, goal, measure, frequency, level) VALUES (?,?,?,?,?,?,?)",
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
    console.log("\x1b[35m%s\x1b[0m",`[repository] Indicator with id = ${results[0].insertId} inserted: ${JSON.stringify(ind)}`);
    return results[0].insertId;
  } catch (error) {
    throw (error);
  }
}

async function remove(id) {
  try {
    var results = await pool.promise().query("DELETE FROM indicator WHERE id = ?", [id]);
    console.log("\x1b[35m%s\x1b[0m",`[repository] Indicator with id = ${id} removed: ${JSON.stringify(results)}`);
    return results;
  } catch (error) {
    throw (error);
  }
}

async function update(indicator) {
  try {
    var results = await pool.promise().query(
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
    console.log("\x1b[35m%s\x1b[0m",`[repository] Indicator with id = ${indicator.id} updated: ${JSON.stringify(results[0])}`);
    return results[0];
  } catch (error) {
    throw error;
  }
}

module.exports = {
  getAll,
  getById,
  getByName,
  add,
  remove,
  update
}