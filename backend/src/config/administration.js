
const User = require("../models/user.model.js");
const bcrypt = require("bcrypt");

async function createAdminUser() {
    try {
      // Buscar si ya existe el administrador
      const admin = await User.findOne({ where: { username: process.env.ADMIN_USERNAME } });
  
      if (!admin) {
        // Si no existe, crear el usuario administrador
        const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
  
        const admin = await User.create({
          username: process.env.ADMIN_USERNAME,
          password: hashedPassword,
          name: 'Administrator',
          email: process.env.ADMIN_EMAIL,
          role: 'admin',
        });
  
        console.log('Admin user created successfully with id: ', admin.id);
      } else {
        console.log('Admin user already exists with id: ', admin.id);
      }
    } catch (err) {
      console.error('Error creating admin user:', err);
    }
  }

module.exports = { createAdminUser };