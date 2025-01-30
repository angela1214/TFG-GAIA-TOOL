const User = require('../models/user');
const userService = require('../services/userService');

async function signup(req, res) {
    const { username, password, name, lastname, email } = req.body;

    try {
        // Llamamos al servicio para crear un usuario
        const userId = await userService.signup(username, password, name, lastname, email);
        
        if (!userId) {
            return res.status(400).json({ 
                title: 'Signup',
                message: 'Error: username not valid',
            });
        }

        // Generamos el token de acceso
        const userForToken = {
            id: userId,
            name: name
        };

        const token = await userService.generateToken(userForToken);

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
            id: userId
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error en el servidor' });
    }
}

async function login(req, res) {
    const { username, password } = req.body;

    try {
        // Llamamos al servicio para verificar las credenciales del usuario
        const { user, token } = await userService.login(username, password);

        if (!user) {
            return res.status(401).json({
                title: 'Login',
                message: 'Invalid credentials',
            });
        }

        // Configuramos las opciones para la cookie
        const cookiesOptions = {
            expires: new Date(Date.now() + 60 * 60 * 1000), // 1 hora
            httpOnly: true
        };

        // Enviamos el token en la cookie
        res.cookie('jwt', token, cookiesOptions);

        // Respondemos al cliente con el token y los datos del usuario
        return res.status(200).json({
            title: 'Login',
            message: 'User logged in successfully',
            token: token,
            id: user.id,
            name: user.name
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error en el servidor' });
    }
}

async function logout(req, res) {
    // Borramos la cookie JWT para hacer el logout
    res.clearCookie('jwt');

    return res.status(200).json({
        title: 'Logout',
        message: 'User logged out successfully'
    });
}

async function getAllUsers(req, res) {
    try {
        const users = await userService.getAllUsers();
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

// async function getById(id) {
//     let user = await userRepository.getById(id);
//     return user;
// }

module.exports = {
    signup,
    login,
    logout,
    getAllUsers,
}