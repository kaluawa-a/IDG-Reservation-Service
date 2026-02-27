import nodemailer from "nodemailer";

function sendValidation(requestEmail) {
  // Create a test account or replace with real credentials.
  const transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: {
      user: "luckynode2@gmail.com",
      pass: "eeei gvbq xzdm dwju",
    },
  });

  // Wrap in an async IIFE so we can use await.
  (async (requestEmail) => {
    const info = await transporter.sendMail({
      from: '"Maddison Foo Koch" <luckynode2@gmail.com>',
      to: requestEmail,
      subject: "Hello ✔",
      text: "Hello world?", // plain‑text body
      html: "<b>Hello world?</b>", // HTML body
    });
  })();
}
export default sendValidation;
