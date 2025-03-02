const pool = require("../config/databaseApp");

async function getAll() {
  try {
    var results = await pool.promise().query("SELECT * FROM organization");
    console.log("\x1b[35m%s\x1b[0m",`[app db] Getting all organizations: ${JSON.stringify(results[0])}`);
    return results[0]; 
  } catch (error) {
    throw(error);
  }
}

async function getByName(name) {
  try {
    var results = await pool.promise().query("SELECT * FROM organization o WHERE o.name = ?", [name]);
    if (results[0][0] != undefined){
      console.log("\x1b[35m%s\x1b[0m",`[app db] Getting organization by name with id = ${JSON.stringify(results[0][0].id)}: ${JSON.stringify(results[0][0])}`);
    } else {
      console.log("\x1b[35m%s\x1b[0m",`[app db] Getting organization by name doesn't exist`);
    }
    return results[0][0]; 
  } catch (error) {
    throw(error);
  }
}

async function getById(id) {
  try {
    var results = await pool.promise().query("SELECT * FROM organization WHERE id = ?", [id]);
    console.log("\x1b[35m%s\x1b[0m",`[repository] Getting organization by id = ${JSON.stringify(results[0][0].id)}: ${JSON.stringify(results[0][0])}`);
    return results[0][0]; 
  } catch (error) {
    throw(error);
  }
}

async function add(organization) {
  try {
    var results = await pool.promise().query("INSERT INTO organization (name, description, country, sector, rangeEmployees, website, goals) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [
          organization.name,            
          organization.description,     
          organization.country,         
          organization.sector,          
          organization.rangeEmployees,  
          organization.website,         
          organization.goals,
        ]
      );
    console.log("\x1b[35m%s\x1b[0m",`[app db] Organization with id = ${results[0].insertId} inserted: ${JSON.stringify(organization)}`);
    return results[0].insertId;
  } catch (error) {
    throw(error);
  }
}

async function update(organization) {
  try {
    var results = await pool.promise().query(
      "UPDATE organization SET name = ?, description = ?, country = ?, sector = ?, rangeEmployees = ?, website = ?, goals = ? WHERE id = ?",
      [
        organization.name,
        organization.description,
        organization.country,
        organization.sector,          
        organization.rangeEmployees,  
        organization.website,         
        organization.goals,  
        organization.id
      ]
    );
    console.log("\x1b[35m%s\x1b[0m",`[app db] Organization with id = ${organization.id} updated: ${JSON.stringify(results[0])}`);
    return results[0];
  } catch (error) {
    throw error;
  }
}

async function remove(id) {
  try {
    var results = await pool.promise().query("DELETE FROM organization WHERE id = ?", [id]);
    console.log("\x1b[35m%s\x1b[0m",`[app db] Organization with id = ${id} removed: ${JSON.stringify(results)}`);
    return results; 
  } catch (error) {
    throw(error);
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