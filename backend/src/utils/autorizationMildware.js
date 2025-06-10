const jwt = require('jsonwebtoken');
const Users = require('../models/user.model.js');

function checkUserRole(requiredRole) {
    return (req, res, next) => {
        
        const token = req.headers['authorization']?.split(' ')[1];

        if (!token) {
            return res.status(401).json({ message: 'No token provided' });
        }
    
        jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {

            if (err) {
                return res.status(403).json({ message: 'Invalid or expired token' });
            }
            
            const userId = decoded.id;

            try {
                const user = await Users.findOne({ where: { id: userId } });
                if (!user) {
                    return res.status(406).json({ error: 'User not found' });
                }
                
                const userRole = user.role;
                
                if (userRole !== requiredRole && userRole !== 'admin') {
                    return res.status(403).json({ message: 'You do not have the required role' });
                }
            } catch(error) {
                    return res.status(500).json({ message: 'Database error', error: err });
            }

            next();
        });
    };
}
  
module.exports = checkUserRole;