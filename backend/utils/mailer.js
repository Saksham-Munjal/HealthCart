const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "munjalsaksham18@gmail.com",
        pass: "sxoh voad itjw smsp",
    },
});
module.exports = transporter;