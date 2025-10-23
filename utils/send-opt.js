const nodemailer = require("nodemailer");

module.exports = async function (email, otp) {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "muhammadalishuhratjonov50@gmail.com",
        pass: ""
      }
    });

    await transporter.sendMail({
      from: "muhammadalishuhratjonov50@gmail.com",
      to: email,
      subject: "DevBook verification code",
      text: "devbook test",
      html: `<b>Verification code: ${otp}</b>`
    });
  } catch (error) {
    throw new Error(error);
  }
};
