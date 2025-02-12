const pool = require("../config/databaseApp");

async function add(user) {
  try {
    const [result] = await pool.promise().query("INSERT INTO user (username, password, name, first_second_name, email, role) VALUES (?,?,?,?,?,?)",
    [
      user.username,
      user.password,
      user.name,
      user.lastname,
      user.email,
      user.role,
    ]
    );
    return result.insertId;
  } catch (error) {
    throw(error);
  }
}

async function update(user){
  try {
    const [result] = await pool.promise().query(
      "UPDATE user SET username = ?, password = ?, name = ?, first_second_name = ?, email = ?, role = ? WHERE id = ?",
      [user.username, user.password, user.name, user.lastname, user.email, user.role, user.id]
    );
    return result.affectedRows > 0;
  } catch (error) {
    throw error;
  }
}

async function remove(id) {
  try {
    const [result] = await pool.promise().query("DELETE FROM user WHERE id = ?", [id]);
    return result.affectedRows > 0;
  } catch (error) {
    throw error;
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

module.exports = { 
  add,
  update,
  remove,
  getByUsername, 
  getById, 
  getAllUsers 
}
