const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

router.post('/login', async(req, res) => {

    const {username, password} = req.body;

    let user = await userController.login(username, password);

    if (user!==undefined) {
        const userForToken = {
            id: user.id,
            name: user.name
        }

        const token = jwt.sign(userForToken, 'tokenForSat', { expiresIn: '1h' });

        const cookiesOptions = {
            expires: new Date(Date.now() + 60 * 60 * 1000),
            httpOnly: true
        }

        res.cookie('jwt', token, cookiesOptions);
        return res.status(200).json({ 
            title: 'Login',
            message: 'User logged in susccessfully',
            token: token,
            id: user.id,
            name: user.name
        });

    } else {
        return res.status(401).json({ 
            title: 'Login',
            message: 'Error: invalid credentials'
        });
    }
})

router.get('/logout', (req, res) => {
    res.clearCookie('jwt');
    return res.status(200).json({ 
        title: 'Logout',
        message: 'User logged out susccessfully'
    });  
});


router.post('/signup', async(req, res) => {
    const {name, lastname, username, password, email} = req.body;

    let passwd = await bcrypt.hash(password, 10);
    let id = await userController.add(name, lastname, username.trim(), passwd, email);
    if (id == undefined) {
        return res.status(400).json({ 
            title: 'Signup',
            message: 'Error: username not valid',
        });
    } else {
        const userForToken = {
            id: id,
            name: name
        }

        const token = jwt.sign(userForToken, 'tokenForSat', { expiresIn: '1h' });

        const cookiesOptions = {
            expires: new Date(Date.now() + 60 * 60 * 1000),
            httpOnly: true
        }
        
        res.cookie('jwt', token, cookiesOptions);

        return res.status(200).json({ 
            title: 'Login',
            message: 'User sign up susccessfully',
            token: token,
            id: id
        });
    }
});

router.get('/allUsers', async (req, res) => {
    let users = await userController.getAllUsers();
    res.send(users);
})

router.get('/user', async (req, res) => {

    const username = req.headers['x-username'];

    let user = await userController.getByUsername(username);
    res.send({'id':user.id, 'name': user.name});
})

module.exports = router;