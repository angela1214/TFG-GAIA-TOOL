const User = require('../models/user');
const userRepository = require('../database/userRepository');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

async function add(name, lastname, username, password, email) {
    let existe = await userRepository.getByUsername(username);
    if (existe !== undefined) return false;
    let user = new User(name, lastname, username, password, email);
    let id = await userRepository.add(user);
    return id;
}

async function login(username, password) {
    let user = await userRepository.getByUsername(username);
    if (user === undefined) {
        return undefined;
    } else {
        let coincide = await bcrypt.compare(password, user.password);
        if (coincide) {
            return user;
        } else {
            return undefined;
        }
    }
}

let isAuthenticated = async (req, res, next) => {
    if(req.cookies.jwt) {
        try {
            const decoded = jwt.verify(req.cookies.jwt, 'tokenForSat');
            let user = await userRepository.getById(decoded.id);
            if(!user) {
                return res.sendStatus(406);
            } else {
                req.user = user;
                return next();
            }
        } catch (error) {
            console.log(error);
            return next();
        }
    } else {
        return res.sendStatus(406);
    }
}

async function getAllUsers() {
    let users = await userRepository.getAllUsers();
    return users;
}

async function getByUsername(username) {
    let user = await userRepository.getByUsername(username);
    if (user === undefined) {
        return false;
    } else {
        return user;
    }
}


// async function getId(user) {
//     let aud = await userRepository.getId(user);
//     return aud;
// }

async function getById(id) {
    let user = await userRepository.getById(id);
    return user;
}

module.exports = {
    add,
    login,
    isAuthenticated,
    getAllUsers,
    getById,
    getByUsername,
} //     getId }