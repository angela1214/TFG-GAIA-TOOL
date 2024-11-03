const pool = require("./database");

async function add(user) {
  try {
    const [result] = await pool.promise().query("INSERT INTO user (name, first_second_name, username, password, email, rol) VALUES (?,?,?,?,?,?)",
    [
      user.name,
      user.lastname,
      user.username,
      user.password,
      user.email,
      'normal_user'
    ]
    );
    return result.insertId;
  } catch (error) {
    throw(error);
  }
}

async function getByUsername(username) {
  try {
    var user = await pool.promise().query("SELECT * FROM user WHERE username = ?", username);
    return user[0][0];
  } catch (error) {
    throw(error);
  }
}

async function getById(id) {
  try {
    var user = await pool.promise().query("SELECT * FROM user WHERE id = ?", id);
    return user[0][0]; 
  } catch (error) {
    throw(error);
  }
}

async function getAllUsers() {
  try {
    let users = await pool.promise().query("SELECT * FROM user");
    return users[0];
  } catch (error) {
    throw(error);
  }
}

// No me parece necesario
// async function getId(name) {
//   try {
//     var user = await pool.promise().query("SELECT id FROM user a WHERE a.username = ?", name);
//     return user[0][0].id; 
//   } catch (error) {
//     throw(error);
//   }
// }


// NECESARIO AÑADIR UPDATE Y REMOVE, se ha quitado getId
module.exports = { 
  add, 
  getByUsername, 
  getById, 
  getAllUsers 
}
