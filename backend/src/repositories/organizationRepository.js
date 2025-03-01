const pool = require("../config/databaseApp");

async function getAll() {
  try {
    var org = await pool.promise().query("SELECT * FROM organization");
    return org[0]; 
  } catch (error) {
    throw(error);
  }
}

async function getByName(name) {
  try {
    var org = await pool.promise().query("SELECT * FROM organization WHERE name = ?", [name]);
    return org[0][0]; 
  } catch (error) {
    throw(error);
  }
}

async function getById(id) {
  try {
    var org = await pool.promise().query("SELECT * FROM organization WHERE id = ?", [id]);
    return org[0][0]; 
  } catch (error) {
    throw(error);
  }
}

async function add(organization) {
  try {
    const [result] = await pool.promise().query("INSERT INTO organization (name, description, country, sector, rangeEmployees, website, goals) VALUES (?, ?, ?, ?, ?, ?, ?)",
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
      return result.insertId;
  } catch (error) {
    throw(error);
  }
}

async function update(organization) {
  try {
    let updated = await pool.promise().query(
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
    return updated[0];
  } catch (error) {
    throw error;
  }
}

async function remove(id) {
  try {
    let removed = await pool.promise().query("DELETE FROM organization WHERE id = ?", [id]);
    return removed; 
  } catch (error) {
    throw(error);
  }
}

module.exports = {
  getAll,
  getById,
  getByName,
  add,
  update,
  remove,
}