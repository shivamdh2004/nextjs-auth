import nodemailer from 'nodemailer';
import User from '@/models/userModels';
import bcrypt from 'bcryptjs';

export const sendEmail = async ({email, emailType, userId }:any) => {
    try {
      const hashedToken = await bcrypt.hash(userId.toString(), 10);

      if (emailType === "VERIFY") {
        await User.findByIdAndUpdate(userId, {
          verifyToken: hashedToken,
          verifyTokenExpiry: Date.now() + 3600000, // 1 hour
        });
      } else if (emailType === "RESET") {
        await User.findByIdAndUpdate(userId, {
          forgotPasswordToken: hashedToken,
          forgotPasswordExpiry: Date.now() + 3600000, // 1 hour
        });
      }

      
      var transport = nodemailer.createTransport({
        host: "sandbox.smtp.mailtrap.io",
        port: 2525,
        auth: {
          user: process.env.NODEMAILER_MAIL_USER!,
          pass: process.env.NODEMAILER_MAIL_PASS!,
        },
      });

      const mailOptions = {
        from: "shivam@gmail.com",
        to: email,
        subject: emailType === "VERIFY" ? "Verify Your Email" : "Reset Your Password",
        html: ` <p> click <a href="${process.env.DOMAIN}/verifyemail?token=${hashedToken}">here</a> to ${emailType === "VERIFY" ? "verify your email" : "reset your password"}</p>`
      }

      const mailres = await transport.sendMail(mailOptions);
      console.log("Email sent:", mailres);

    } catch (error:any) {
        throw new Error(`Error sending email: ${error.message}`);
    }
}