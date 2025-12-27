const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

class EmailService {
    /**
     * Sends a recovery code to the user's email
     * @param {string} toEmail - recipient email
     * @param {string} code - 6-digit recovery code
     */
    static async sendRecoveryCode(toEmail, code) {
        const mailOptions = {
            from: `"Gaia Tool" <${process.env.EMAIL_USER}>`,
            to: toEmail,
            subject: 'Password Recovery Code',
            text: `
                Hello,

                Your password recovery code is: ${code}.

                Please open the application to recover your password.

                Best regards,
                The Gaia Tool Support Team.
            `,
            html: `
                <p>Hello,</p>
                <p>>Your password recovery code is: <b>${code}</b>.</p>
                <p>Please open the application to recover your password.</p>
                <p>Best regards,<br>The Gaia Tool Support Team.</p>
            `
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

    /**
     * Sends an assignment notification for a business process
     * @param {string} toEmail - recipient email
     * @param {string} processName - name of the business process
     * @param {string} processDescription - description of the process (if any)
     * @param {string} processType - type of the business process (e.g., "Key", "Strategic", etc.)
     */
    static async sendAssignmentNotification(toEmail, processName, processDescription = '', processType) {

        const descriptionText = processDescription ? `<p><b>Description:</b><br>${processDescription}.</p>` : '';
        const descriptionTextPlain = processDescription ? `Description of the process: ${processDescription}.` : '';

        const mailOptions = {
            from: `"Gaia Tool" <${process.env.EMAIL_USER}>`,
            to: toEmail,
            subject: `New Business Process`,
            text: `
                Hello,

                You have been assigned as the responsible person for the business process: ${processName}.
                
                Type of process: ${processType}.
                
                ${descriptionTextPlain}

                Please open the application to view the indicators and other details of the process.

                Best regards,
                The Gaia Tool Support Team
            `,
            html: `
                <p>Hello,</p>
                <p>You have been assigned as the <b>responsible person</b> for the business process: <b>${processName}</b>.</p>
                <p><b>Type of process:</b> ${processType}.</p>
                ${descriptionText}
                <p>Please open the application to view the <b>indicators</b> and other <b>details</b> of the process.</p>
                <p>Best regards,<br>The Gaia Tool Support Team</p>
            `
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
}

module.exports = EmailService;