const pool = require("../config/databaseApp");

async function getAll() {
  try {
    var results = await pool.promise().query("SELECT * FROM user");
    console.log("\x1b[35m%s\x1b[0m", `[app db] Getting all users: ${JSON.stringify(results[0])}`);
    return results[0];
  } catch (error) {
    throw (error);
  }
}

async function getByUsername(username) {
  try {
    var results = await pool.promise().query("SELECT * FROM user WHERE username = ?", username);
    if (results[0][0] != undefined) {
      console.log("\x1b[35m%s\x1b[0m", `[app db] Getting user by username with id = ${JSON.stringify(results[0][0].id)}: ${JSON.stringify(results[0][0])}`);
    } else {
      console.log("\x1b[35m%s\x1b[0m", `[app db] Getting user by username doesn't exist`);
    }
    return results[0][0];
  } catch (error) {
    throw (error);
  }
}

async function getById(id) {
  try {
    var results = await pool.promise().query("SELECT * FROM user WHERE id = ?", id);
    console.log("\x1b[35m%s\x1b[0m", `[repository] Getting user by id = ${JSON.stringify(results[0][0].id)}: ${JSON.stringify(results[0][0])}`);
    return results[0][0];
  } catch (error) {
    throw (error);
  }
}

async function add(user) {
  try {
    var results = await pool.promise().query("INSERT INTO user (username, password, name, first_second_name, email, role) VALUES (?,?,?,?,?,?)",
      [
        user.username,
        user.password,
        user.name,
        user.lastname,
        user.email,
        user.role,
      ]
    );
    console.log("\x1b[35m%s\x1b[0m", `[app db] User with id = ${results[0].insertId} inserted: ${JSON.stringify(user)}`);
    return results[0].insertId;
  } catch (error) {
    throw (error);
  }
}

async function remove(id) {
  try {
    var results = await pool.promise().query("DELETE FROM user WHERE id = ?", [id]);
    console.log("\x1b[35m%s\x1b[0m", `[app db] User with id = ${id} removed: ${JSON.stringify(results)}`);
    return results;
  } catch (error) {
    throw error;
  }
}

async function update(user) {
  try {
    var results = await pool.promise().query(
      "UPDATE user SET username = ?, password = ?, name = ?, first_second_name = ?, email = ?, role = ? WHERE id = ?",
      [user.username, user.password, user.name, user.lastname, user.email, user.role, user.id]
    );
    console.log("\x1b[35m%s\x1b[0m", `[app db] User with id = ${user.id} updated: ${JSON.stringify(results[0])}`);
    return results[0];
  } catch (error) {
    throw error;
  }
}

module.exports = {
  getAll,
  getByUsername,
  getById,
  add,
  remove,
  update
}
