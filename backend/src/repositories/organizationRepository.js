const pool = require("../config/database");

async function add(organizacion, user_id) {
  try {
    const [result] = await pool.promise().query("INSERT INTO organization (name, description, country, sector, rangeEmployees, website, goals, factors, owner) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [
          organizacion.name,            
          organizacion.description,     
          organizacion.country,         
          organizacion.sector,          
          organizacion.rangeEmployees,  
          organizacion.website,         
          organizacion.goals,  
          organizacion.factors,       
          user_id          
        ]
      );
      return result.insertId;
  } catch (error) {
    throw(error);
  }
}

// async function get(nombre) {
//   try {
//     var organizacion = await pool.promise().query("SELECT * FROM organizacion o WHERE o.nombre = ?", nombre);
//     return organizacion[0][0]; 
//   } catch (error) {
//     throw(error);
//   }
// }

// async function getId(nombre) {
//   try {
//     var organizacion = await pool.promise().query("SELECT id FROM organizacion o WHERE o.nombre = ?", nombre);
//     return organizacion[0][0].id; 
//   } catch (error) {
//     throw(error);
//   }
// }

async function getByName(name, owner) {
  try {
    var org = await pool.promise().query("SELECT * FROM organization WHERE owner = ? and name = ?", [owner, name]);
    return org[0][0]; 
  } catch (error) {
    throw(error);
  }
}

async function getById(id) {
  try {
    var org = await pool.promise().query("SELECT * FROM organization WHERE id = ?", id);
    return org[0][0]; 
  } catch (error) {
    throw(error);
  }
}

async function getAll(owner) {
  try {
    var org = await pool.promise().query("SELECT * FROM organization WHERE owner = ?", owner);
    return org[0]; 
  } catch (error) {
    throw(error);
  }
}

// async function remove(nombre) {
//   try {
//     let eliminar = await pool.promise().query("DELETE FROM organizacion WHERE nombre = ?", nombre);
//     return eliminar; 
//   } catch (error) {
//     throw(error);
//   }
// }

// async function editar(organizacion, id) {
//   try {
//     let editado = await pool.promise().query(
//       "UPDATE organizacion SET nombre = ?, descripcion = ?, tipo = ?, creador = ? WHERE id = ?",
//       [
//         organizacion.nombre,
//         organizacion.descripcion,
//         organizacion.tipo,
//         organizacion.creador,
//         id
//       ]
//     );
//     return editado[0];
//   } catch (error) {
//     throw error;
//   }
// }

module.exports = {
  add,
  getAll,
  getById,
  getByName,
}