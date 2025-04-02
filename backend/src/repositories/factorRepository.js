const pool = require("../config/databaseApp");

async function getAll() {
    try {
        let results = await pool.promise().query("SELECT * FROM criticalfactor");
        console.log("\x1b[35m%s\x1b[0m", `[app db] Getting all critical factors: ${JSON.stringify(results[0])}`);
        return results[0];
    } catch (error) {
        throw (error);
    }
}

async function getById(id) {
    try {
        var results = await pool.promise().query("SELECT * FROM criticalfactor WHERE id = ?", id);
        console.log("\x1b[35m%s\x1b[0m",`[repository] Getting critical factor by id = ${JSON.stringify(results[0][0].id)}: ${JSON.stringify(results[0][0])}`);
        return results[0][0]; 
    } catch (error) {
        throw(error);
    }
}

async function getNameByOrganization(id) {
    try {
        var results = await pool.promise().query("SELECT name FROM criticalfactor cf WHERE cf.organization = ?", [id]);
        if (results[0] != undefined) {
            console.log("\x1b[35m%s\x1b[0m", `[app db] Getting critical factor name: ${JSON.stringify(results[0])}`);
        } else {
            console.log("\x1b[35m%s\x1b[0m", `[app db] Getting critical factor by id ${JSON.stringify(id)} organization doesn't exist`);
        }
        return results[0];
    } catch (error) {
        throw (error);
    }
}

async function getIdByOrganization(id) {
    try {
        var results = await pool.promise().query("SELECT id FROM criticalfactor cf WHERE cf.organization = ?", [id]);
        console.log("\x1b[35m%s\x1b[0m", `[app db] Getting critical factor by id = ${JSON.stringify(id)} organization: ${JSON.stringify(results[0])}`);
        return results[0];
    } catch (error) {
        throw (error);
    }
}

async function add(name, organization) {
    try {
        var results = await pool.promise().query("INSERT INTO criticalfactor (name, organization) VALUES (?, ?)", [name, organization]);
        console.log("\x1b[35m%s\x1b[0m", `[app db] Critical factor with id = ${results[0].insertId} inserted: ${JSON.stringify({ 'name': name, 'organization': organization })}`);
        return results[0].insertId;
    } catch (error) {
        throw (error);
    }
}

async function remove(id) {
    try {
        var results = await pool.promise().query("DELETE FROM criticalfactor WHERE id = ?", id);
        console.log("\x1b[35m%s\x1b[0m", `[app db] Critical factor with id = ${id} removed: ${JSON.stringify(results)}`);
        return results;
    } catch (error) {
        throw (error);
    }
}

async function update(name, id) {
    try {
        var results = await pool.promise().query("UPDATE criticalfactor SET name = ? WHERE id = ?", [name, id]);
        console.log("\x1b[35m%s\x1b[0m", `[app db] Critical factor with id = ${organization.id} updated: ${JSON.stringify(results[0])}`);
        return results[0];
    } catch (error) {
        throw error;
    }
}

module.exports = {
    getAll,
    getById,
    getNameByOrganization,
    getIdByOrganization,
    add,
    remove,
    update,
}