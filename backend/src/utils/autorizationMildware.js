const jwt = require('jsonwebtoken');

const userController = require('../controllers/userController');

function checkUserRole(requiredRole) {
    return (req, res, next) => {
        
        const token = req.headers['authorization']?.split(' ')[1]; // 'Bearer <token>'
        // Si no hay token, responde con un error 401 (No autenticado)
        if (!token) {
            return res.status(401).json({ message: 'No token provided' });
        }
    
        // Verificar el token
        jwt.verify(token, process.env.PASSWORD_TOKEN, async (err, decoded) => {

            if (err) {
            // Si el token es inválido, responder con 403 (Prohibido)
            return res.status(403).json({ message: 'Invalid or expired token' });
            }
            
            const userId = decoded.id;

            // Realizar la consulta a la base de datos para obtener el rol del usuario
            try {
                const user = await userController.getById(userId);

                if (user == null || user == undefined) {
                    // Si no se encuentra el usuario
                    return res.status(404).json({ message: 'User not found' });
                }
                
                const userRole = user.role;
                
                // Verificar si el rol del usuario coincide con el rol requerido
                if (userRole !== requiredRole && userRole !== 'admin') {
                    return res.status(403).json({ message: 'You do not have the required role' });
                }
            } catch(error) {
                    // Si hay un error al consultar la base de datos, responder con 500 (Error del servidor)
                    return res.status(500).json({ message: 'Database error', error: err });
            }

            // Si todo está correcto, pasa al siguiente middleware o ruta
            next();
        });
    };
}
  
module.exports = checkUserRole;
