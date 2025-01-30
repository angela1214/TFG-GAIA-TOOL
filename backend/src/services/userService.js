const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userRepository = require('../repositories/userRepository');
const User = require('../models/user');

async function signup(username, password, name, lastname, email) {
    // Verificamos si el usuario ya existe
    const exist = await userRepository.getByUsername(username);
    
    if (exist) {
        return null; // Si ya existe, devolvemos null
    }

    // Encriptamos la contraseña
    const hashedPassword = await bcrypt.hash(password, 10);
    // Creamos el nuevo usuario
    const user = new User(username, hashedPassword, name, lastname, email);
  
    // Llamamos al repositorio para agregar el nuevo usuario
    const userId = await userRepository.add(user);

    return userId; // Retornamos el ID del nuevo usuario
}

// Método para generar el token JWT
function generateToken(user) {
    return jwt.sign(
        { id: user.id, name: user.name },
        'tokenForSat', // Clave secreta
        { expiresIn: '1h' } // Expiración del token
    );
}

async function login(username, password) {
    const user = await userRepository.getByUsername(username);

    if (!user) {
        throw new Error('User not found');
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
        throw new Error('Invalid credentials');
    }

    // Generamos el token de acceso
    const userForToken = {
        id: user.id,
        name: user.name
    };

    const token = jwt.sign(userForToken, 'tokenForSat', { expiresIn: '1h' });

    return { user, token };
}

async function getAllUsers() {
    const users = await userRepository.getAllUsers();
    return users;
}

module.exports = {
    signup,
    generateToken,
    login,
    getAllUsers,
};