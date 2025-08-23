const Users = require('../models/user.model.js');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const sequelize = require('../config/sequelize.js');
const handleValidation = require('../validators/handleValidations.js');

async function register(req, res) {

    if (handleValidation(req, res)) return;

    const { username, password, name, first_second_name, email } = req.body;
    const transaction = await sequelize.transaction();
    try {
        const existingUser = await Users.findOne({ where: { username } });
        if (existingUser) {
            return res.status(400).json({errors: { username: 'Username already exists.' }});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await Users.create({
            username,
            password: hashedPassword,
            name,
            first_second_name,
            email,
            role: 'evaluator auditor'
        }, { transaction });

        const userData = {
            id: newUser.id,
            name: newUser.name
        }
        
        const token = jwt.sign(userData, process.env.JWT_SECRET, { expiresIn: '1h' });

        const cookiesOptions = {
            expires: new Date(Date.now() + 60 * 60 * 1000),
            httpOnly: true
        };

        res.cookie('jwt', token, cookiesOptions);

        await transaction.commit();

        res.status(201).json({
            message: 'User registered successfully.',
            token: token,
            id: newUser.id,
            name: newUser.name,
            role: newUser.role
        });
    } catch (error) {
        await transaction.rollback();
        console.error('Error registering user:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

async function login(req, res) {
    const { username, password } = req.body;
    try {
        const user = await Users.findOne({ where: { username } });
        if (!user) {
            return res.status(401).json({ error: 'Invalid username or password.' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid username or password.' });
        }

        const userData = {
            id: user.id,
            name: user.name
        }

        const token = jwt.sign(userData, process.env.JWT_SECRET, { expiresIn: '1h' });

        const cookiesOptions = {
            expires: new Date(Date.now() + 60 * 60 * 1000),
            httpOnly: true,
            path: '/',
        };

        res.cookie('jwt', token, cookiesOptions);

        res.status(200).json({
            message: 'User logged in successfully',
            token: token,
            id: user.id,
            name: user.name,
            role: user.role
        });
    } catch (error) {
        console.error('Error logging in user:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

async function logout(req, res) {
    try {
        res.clearCookie('jwt', { path: '/' });
        res.status(200).json({ message: 'User logged out successfully' });
    } catch (error) {
        console.error('Error logging out user:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

async function get_users(req, res) {
    try {
        const users = await Users.findAll();
        res.status(200).json(users);
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

async function get_user(req, res) {
    const { id } = req.params;
    try {
        const user = await Users.findOne({ where: { id } });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.status(200).json(user);
    } catch (error) {
        console.error('Error fetching user:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

async function change_role_user(req, res) {

    const { id } = req.params;
    const { role } = req.body;

    try {
        const user = await Users.findOne({ where: { id } });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        await Users.update(
            { role },
            { where: { id } }
        );
        res.status(200).json({ message: 'User role updated successfully' });
    } catch (error) {
        console.error('Error updating user:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

async function update_user(req, res) {

    if (handleValidation(req, res)) return;

    const { id } = req.params;
    const { username, password, name, first_second_name, email, role } = req.body;

    try {
        const user = await Users.findOne({ where: { id } });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await Users.update(
            { username, password: hashedPassword, name, first_second_name, email, role },
            { where: { id } }
        );
        res.status(200).json({ message: 'User updated successfully' });
    } catch (error) {
        console.error('Error updating user:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

async function delete_user(req, res) {
    const { id } = req.params;
    try {
        const user = await Users.findOne({ where: { id } });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        await Users.destroy({ where: { id } });
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

module.exports = {
    register,
    login,
    logout,
    get_users,
    get_user,
    update_user,
    change_role_user,
    delete_user
};