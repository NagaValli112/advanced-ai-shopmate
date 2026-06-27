const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host:"smtp.gmail.com",
    port:587,
    secure:false,
    auth:{
        user: process.env.SMTP_EMAIL,
        pass: process.env.SMTP_PASSWORD
    }
});
const sendVerificationEmail = async(email,name,token)=>{
    const verifyLink=`http://localhost:3001/api/users/verify/${token}`;
    await transporter.sendMail({
        from: process.env.SMTP_EMAIL,
        to:email,
        subject: "Verify your email",
        html: `
            <h2>welcome ${name},</h2>
            <p>Please click the link below to verify your email:</p>
            <a href="${verifyLink}">Verify Email</a>  
            `
    });
};
const sendEmail=async({to,subject,text,html})=>{
    await transporter.sendMail({
        from: `"ShopMate" <${process.env.SMTP_EMAIL}>`,
        to,
        subject,
        text,
        html
    });
};
module.exports={sendVerificationEmail,sendEmail};