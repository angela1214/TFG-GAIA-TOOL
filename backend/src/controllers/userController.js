const userRepository = require('../repositories/userRepository');
const { validationResult } = require('express-validator');
const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

async function register(req, res) {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    
    const { username, password, name, lastname, email } = req.body.user;

    try {
        
        const exist = await userRepository.getByUsername(username);
        if (exist) {
            return res.status(400).json({ 
                title: 'Signup',
                message: 'Error: username not valid',
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User(username, hashedPassword, name, lastname, email, 'internal auditor');

        const userId = await userRepository.add(user);

        if (!userId) {
            return res.status(400).json({ 
                title: 'Signup',
                message: 'Error: username not valid',
            });
        }

        // Generamos el token de acceso
        const userForToken = {
            id: userId,
            name: user.name
        };

        const token = await generateToken(userForToken);

        // Configuramos las opciones para la cookie
        const cookiesOptions = {
            expires: new Date(Date.now() + 60 * 60 * 1000),
            httpOnly: true
        };

        // Enviamos el token en la cookie
        res.cookie('jwt', token, cookiesOptions);

        // Respondemos al cliente
        return res.status(200).json({
            title: 'Signup',
            message: 'User signed up successfully',
            token: token,
            id: userId,
            role: user.role,
            name: user.name,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error en el servidor' });
    }
}

// Método para generar el token JWT
function generateToken(user) {
    return jwt.sign(
        { id: user.id, name: user.name },
        process.env.PASSWORD_TOKEN, // Clave secreta
        { expiresIn: '1h' } // Expiración del token
    );
}

async function login(req, res) {

    const { username, password } = req.body;

    try {
        const user = await userRepository.getByUsername(username);
        
        if (!user) {
            return res.status(401).json({
                title: 'Login',
                message: 'Invalid credentials',
            });
        }
    
        const passwordMatch = await bcrypt.compare(password, user.password);
    
        if (!passwordMatch) {
            return res.status(401).json({
                title: 'Login',
                message: 'Invalid credentials',
            });
        }
    
        // Generamos el token de acceso
        const userForToken = {
            id: user.id,
            username: user.username
        };

        const token = jwt.sign(userForToken, process.env.PASSWORD_TOKEN, { expiresIn: '1h' });
    
        // Configuramos las opciones para la cookie
        const cookiesOptions = {
            expires: new Date(Date.now() + 60 * 60 * 1000), // 1 hora
            httpOnly: true,
            path: '/'
        };

        // Enviamos el token en la cookie
        res.cookie('jwt', token, cookiesOptions);

        // Respondemos al cliente con el token y los datos del usuario
        return res.status(200).json({
            title: 'Login',
            message: 'User logged in successfully',
            token: token,
            id: user.id,
            name: user.name,
            role: user.role,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error en el servidor' });
    }
}

async function logout(req, res) {
    // Borramos la cookie JWT para hacer el logout
    res.clearCookie('jwt',  { path: '/' });

    return res.status(200).json({
        title: 'Logout',
        message: 'User logged out successfully'
    });
}

async function get_all_users(req, res) {
    try {
        const users = await userRepository.getAllUsers();
        return res.status(200).json({
            title: 'All Users',
            message: 'Users fetched successfully',
            users: users
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error en el servidor' });
    }
}

// async function getByUsername(username) {
//     let user = await userRepository.getByUsername(username);
//     if (user === undefined) {
//         return false;
//     } else {
//         return user;
//     }
// }

// async function getId(user) {
//     let aud = await userRepository.getId(user);
//     return aud;
// }

async function getById(id) {
    let user = await userRepository.getById(id);
    return user;
}

async function update_user(req, res) {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    
    const { user } = req.body;

    const response = await userRepository.update(user)

    return res.status(201).json({
        title: 'Update User',
        message: 'User updated successfully',
    });

}

module.exports = {
    register,
    login,
    logout,
    get_all_users,
    update_user,
    getById,
}