import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

export async function sendEmail({
    to,
    subject,
    text,
    html,
    attachments = [],
}) {
    try {

        const info = await transporter.sendMail({
            from: process.env.SMTP_FROM,
            to,
            subject,
            text,
            html,
            attachments,
        });

        return {
            success: true,
            messageId: info.messageId,
        };

    } catch (error) {

        console.error("Email Error:", error);

        return {
            success: false,
            error: error.message,
        };

    }
}