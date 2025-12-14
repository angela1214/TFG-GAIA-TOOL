const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

/**
 * Sends a recovery code to the user's email
 * @param {string} toEmail - recipient email
 * @param {string} code - 6-digit recovery code
 */
async function sendRecoveryCode(toEmail, code) {
    const mailOptions = {
        from: `"Gaia Tool" <${process.env.EMAIL_USER}>`,
        to: toEmail,
        subject: 'Password Recovery Code',
        text: `Your password recovery code is: ${code}`,
        html: `<p>Your password recovery code is: <b>${code}</b></p>`
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent:', info.response);
        return true;
    } catch (error) {
        console.error('Error sending email:', error);
        return false;
    }
}

module.exports = { sendRecoveryCode };
