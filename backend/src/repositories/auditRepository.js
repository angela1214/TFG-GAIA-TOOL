const pool = require("../config/databaseApp");

async function getAll() {
  try {
    var results = await pool.promise().query("SELECT * FROM audit");
    console.log("\x1b[35m%s\x1b[0m",`[app db] Getting all audits: ${JSON.stringify(results[0])}`);
    return results[0]; 
  } catch (error) {
    throw(error);
  }
}

async function getByName(name) {
  try {
    var results = await pool.promise().query("SELECT * FROM audit o WHERE o.name = ?", [name]);
    if (results[0][0] != undefined){
      console.log("\x1b[35m%s\x1b[0m",`[app db] Getting audit by name with id = ${JSON.stringify(results[0][0].id)}: ${JSON.stringify(results[0][0])}`);
    } else {
      console.log("\x1b[35m%s\x1b[0m",`[app db] Getting audit by name doesn't exist`);
    }
    return results[0][0]; 
  } catch (error) {
    throw(error);
  }
}

async function getById(id) {
  try {
    var results = await pool.promise().query("SELECT * FROM audit WHERE id = ?", [id]);
    console.log("\x1b[35m%s\x1b[0m",`[repository] Getting audit by id = ${JSON.stringify(results[0][0].id)}: ${JSON.stringify(results[0][0])}`);
    return results[0][0]; 
  } catch (error) {
    throw(error);
  }
}

async function add(audit) {
  try {
    var results = await pool.promise().query("INSERT INTO audit (name, description, auditor, manager, init_date, end_date, frequency, state, organization) VALUES (?,?,?,?,?,?,?,?,?)",
    [
      audit.name,
      audit.description,
      audit.auditor,
      audit.manager,
      audit.init_date,
      audit.end_date,
      audit.frequency,
      audit.state,
      audit.organization
    ]
    ); 
    console.log("\x1b[35m%s\x1b[0m",`[app db] Audit with id = ${results[0].insertId} inserted: ${audit}`);
    return results[0].insertId;
  } catch (error) {
    console.log(error)
    throw(error);
  }
}

async function add_process_audit(processId, auditId) {
  try {
    var results = await pool.promise().query("INSERT INTO businessprocess_audit (process, audit) VALUES (?,?)",
    [
      processId,
      auditId,
    ]
    ); 
    console.log("\x1b[35m%s\x1b[0m",`[app db] Bussiness process ${JSON.stringify(processId)} related with audit ${JSON.stringify(auditId)}`);
    return results[0].affectedRows;
  } catch (error) {
    console.log(error)
    throw(error);
  }
}

async function get_process_audit(id) {
  try {
    var results = await pool.promise().query("SELECT * FROM businessprocess_audit WHERE audit = ?", id);
    console.log("\x1b[35m%s\x1b[0m",`[repository] Getting business procesess ${JSON.stringify(results[0])} related with audit ${id}`);
    return results[0]; 
  } catch (error) {
    throw(error);
  }
}

async function remove(id) {
  try {
    var results = await pool.promise().query("DELETE FROM audit WHERE id = ?", [id]);
    console.log("\x1b[35m%s\x1b[0m",`[app db] Audit with id = ${id} removed: ${JSON.stringify(results)}`);
    return results; 
  } catch (error) {
    throw(error);
  }
}

async function update(audit) {
  try {
    var results = await pool.promise().query(
      "UPDATE audit SET name = ?, description = ?, auditor = ?, manager = ?, init_date = ?, end_date = ?, frequency = ?, state = ?, organization = ? WHERE id = ?",
      [
        audit.name,
        audit.description,
        audit.auditor,
        audit.manager,
        audit.init_date,
        audit.end_date,
        audit.frequency,
        audit.state,
        audit.organization,
        audit.id
      ]
    );
    console.log("\x1b[35m%s\x1b[0m",`[app db] Audit with id = ${organization.id} updated: ${JSON.stringify(results[0])}`);
    return results[0];
  } catch (error) {
    throw error;
  }
}

module.exports = {
  getAll,
  getByName,
  getById,
  add, 
  add_process_audit,
  get_process_audit,
  remove,
  update
}