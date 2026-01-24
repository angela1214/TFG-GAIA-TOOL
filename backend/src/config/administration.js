
const User = require("../models/user.model.js");
const Audits = require("../models/audit.model.js");
const EmailService = require('../services/mailer');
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

  async function checkAudits() {
    try {
      // Auditorias que empiezan hoy
      const audits = await Audits.findAll({ where: {init_date : new Date() } });
      const dataAudits = audits.map(audit => audit.dataValues);
      if (dataAudits.length > 0) {
        await Promise.all(
          dataAudits.map(async (audit) => {
            if (audit.state === 'Not started') {
              await Audits.update({ state: 'Pending' }, { where: { id: audit.id } });
              const auditor = await User.findOne({ where: { id: audit.auditor } });
              const manager = await User.findOne({ where: { id: audit.manager } });
              await EmailService.sendAuditInitiationReminder(auditor.email, audit.id, audit.name, audit.init_date, audit.end_date, manager.name);
            }
          }
        ));
      }
      // Auditorias que le quedan 5 días para finalizar
      const today = new Date();
      const fiveDaysLater = new Date();
      fiveDaysLater.setDate(today.getDate() + 5);
      const auditsEndingSoon = await Audits.findAll({ where: { end_date : fiveDaysLater } });
      const dataAuditsEndingSoon = auditsEndingSoon.map(audit => audit.dataValues);
      if (dataAuditsEndingSoon.length > 0) {
        await Promise.all(
          dataAuditsEndingSoon.map(async (audit) => {
            const auditor = await User.findOne({ where: { id: audit.auditor } });
            await EmailService.sendAuditEndingSoonReminder(auditor.email, audit.id, audit.name, audit.end_date);
          })
        );
      }
      // Auditorias que han finalizado hoy
      const auditsFinished = await Audits.findAll({ where: { end_date : today } });
      const dataAuditsFinished = auditsFinished.map(audit => audit.dataValues);
      if (dataAuditsFinished.length > 0) {
        await Promise.all(
          dataAuditsFinished.map( async (audit) => {
            if (audit.state === 'Evaluated') {
              await Audits.update({ state: 'Closed' }, { where: { id: audit.id } });
            } else if (audit.state !== 'Closed') {
              await Audits.update({ state: 'Not evaluated' }, { where: { id: audit.id } });
            }
            const auditor = await User.findOne({ where: { id: audit.auditor } });
            const manager = await User.findOne({ where: { id: audit.manager } });
            await EmailService.sendAuditFinalizationAvertisement(manager.email, audit.id, audit.name);
            await EmailService.sendAuditFinalizationAvertisement(auditor.email, audit.id, audit.name);
          })
        );
      }

    } catch (error) {
      console.error('Error checking audits:', error);
    }
}

module.exports = { 
  createAdminUser,
  checkAudits
};