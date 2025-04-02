const pool = require("../config/databaseApp");

async function getAll() {
  try {
    var results = await pool.promise().query("SELECT * FROM businessprocess");
    console.log("\x1b[35m%s\x1b[0m",`[app db] Getting all business process: ${JSON.stringify(results[0])}`);
    return results[0]; 
  } catch (error) {
    throw(error);
  }
}

async function getByName(name) {
  try {
    var results = await pool.promise().query("SELECT * FROM businessprocess o WHERE o.name = ?", [name]);
    if (results[0][0] != undefined){
      console.log("\x1b[35m%s\x1b[0m",`[app db] Getting business process by name with id = ${JSON.stringify(results[0][0].id)}: ${JSON.stringify(results[0][0])}`);
    } else {
      console.log("\x1b[35m%s\x1b[0m",`[app db] Getting business process by name doesn't exist`);
    }
    return results[0][0]; 
  } catch (error) {
    throw(error);
  }
}

async function getById(id) {
  try {
    var results = await pool.promise().query("SELECT * FROM businessprocess WHERE id = ?", id);
    console.log("\x1b[35m%s\x1b[0m",`[repository] Getting business process by id = ${JSON.stringify(results[0][0].id)}: ${JSON.stringify(results[0][0])}`);
    return results[0][0]; 
  } catch (error) {
    throw(error);
  }
}

async function get_indicators_by_processId(processId) {
  try {
    var results = await pool.promise().query("SELECT * FROM indicator_businessprocess b WHERE b.process = ?", processId); 
    console.log("\x1b[35m%s\x1b[0m",`[app db] Indicators ${JSON.stringify(results[0])} related with process id = ${JSON.stringify(processId)}`);
    return results[0];
  } catch (error) {
    console.log(error)
    throw(error);
  }
}

async function add(process) {
  try {
    var results = await pool.promise().query("INSERT INTO businessprocess (name, description, type, map, responsible) VALUES (?,?,?,?,?)",
    [
      process.name,
      process.description,
      process.type,
      process.map,
      process.responsible
    ]
    ); 
    console.log("\x1b[35m%s\x1b[0m",`[app db] Business process with id = ${results[0].insertId} inserted: ${JSON.stringify(process)}`);
    return results[0].insertId;
  } catch (error) {
    console.log(error)
    throw(error);
  }
}

async function add_process_indicator(indicatorId, processId) {
  try {
    var results = await pool.promise().query("INSERT INTO indicator_businessprocess (indicator, process) VALUES (?,?)",
    [
      indicatorId,
      processId,
    ]
    ); 
    console.log("\x1b[35m%s\x1b[0m",`[app db] Bussiness process ${JSON.stringify(processId)} related with indicator ${JSON.stringify(indicatorId)}`);
    return results[0].affectedRows;
  } catch (error) {
    console.log(error)
    throw(error);
  }
}

async function remove(id) {
  try {
    var results = await pool.promise().query("DELETE FROM businessprocess WHERE id = ?", [id]);
    console.log("\x1b[35m%s\x1b[0m",`[app db] Business process with id = ${id} removed: ${JSON.stringify(results)}`);
    return results; 
  } catch (error) {
    throw(error);
  }
}

async function update(process) {
  try {
    var results = await pool.promise().query(
      "UPDATE businessprocess SET name = ?, description = ?, type = ?, map = ?, responsible = ? WHERE id = ?",
      [
        process.name,
        process.description,
        process.type,
        process.map,
        process.responsible,
        process.id
      ]
    );
    console.log("\x1b[35m%s\x1b[0m",`[app db] Business process with id = ${organization.id} updated: ${JSON.stringify(results[0])}`);
    return results[0];
  } catch (error) {
    throw error;
  }
}

module.exports = {
  getAll,
  getByName,
  getById,
  get_indicators_by_processId,
  add, 
  add_process_indicator,
  remove,
  update
}