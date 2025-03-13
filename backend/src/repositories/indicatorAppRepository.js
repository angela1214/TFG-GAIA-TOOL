const pool = require("../config/databaseApp");

async function getAll() {
  try {
    var results = await pool.promise().query("SELECT * FROM indicator");
    console.log("\x1b[35m%s\x1b[0m", `[app db] Getting all indicators: ${JSON.stringify(results[0])}`);
    return results[0];
  } catch (error) {
    throw (error);
  }
}

async function getByIndID(indID) {
  try {
    var results = await pool.promise().query("SELECT * FROM indicator i WHERE i.indID = ?", [indID]);
    console.log("\x1b[35m%s\x1b[0m", `[app db] Getting indicator by indID = ${JSON.stringify(results[0][0].id)} from app db: ${JSON.stringify(results[0][0])}`);
    return results[0][0];
  } catch (error) {
    throw (error);
  }
}

async function getById(id) {
  try {
    var results = await pool.promise().query("SELECT * FROM indicator WHERE id = ?", [id]);
    console.log("\x1b[35m%s\x1b[0m", `[app db] Getting indicator by id = ${JSON.stringify(results[0][0])} from app db: ${JSON.stringify(results[0][0])}`);
    return results[0][0];
  } catch (error) {
    throw (error);
  }
}


async function add(name, indID, factor) {
  try {
    results = await pool.promise().query("INSERT INTO indicator (name, indID, criticalFactorID) VALUES (?,?,?)", [name, indID, factor]);
    console.log("\x1b[35m%s\x1b[0m", `[app db] Indicator with id = ${results[0].insertId} inserted in app db: ${JSON.stringify(results)}`);
    return results[0].insertId;
  } catch (error) {
    throw (error);
  }
}

async function remove(id) {
  try {
    var results = await pool.promise().query("DELETE FROM indicator WHERE id = ?", [id]);
    console.log("\x1b[35m%s\x1b[0m", `[app db] Indicator with id = ${id} removed from app db: ${JSON.stringify(results)}`);
    return results;
  } catch (error) {
    throw (error);
  }
}

async function update(name, indID, criticalFactor, id) {
  try {
    let results = await pool.promise().query("UPDATE indicator SET name = ?, indID = ?, criticalFactorID = ? WHERE id = ?", [name, indID, criticalFactor, id]);
    console.log("\x1b[35m%s\x1b[0m", `[app db] Indicator with id = ${id} updated in app db: ${JSON.stringify(results[0])}`);
    return results[0];
  } catch (error) {
    throw error;
  }
}

module.exports = {
  getAll,
  getByIndID,
  getById,
  add,
  remove,
  update
}