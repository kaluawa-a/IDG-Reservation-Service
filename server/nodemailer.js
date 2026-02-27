import nodemailer from "nodemailer";
function sendValidation(requestEmail, mailEvent) {
  const transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: {
      user: "luckynode2@gmail.com",
      pass: "eeei gvbq xzdm dwju",
    },
  });

  let mailMessage = "";
  switch (mailEvent) {
    case "complete":
      mailMessage =
        "Un message en anglais va suivre/A message in English will follow\n\n\n\n\n" +
        "Bonjour, \n\n" +
        "Votre demande d'outil a été transmise à l'administrateur IDG. Vous serez informé par courriel de la décision prise.\n\n" +
        "Merci d'avoir utilisé nos services, \nstagiaires du personnel IDG";

      "Hello,\n\n" +
        "Your tool request has been sent to the IDG administrator for review. You will be notified by email when a decision had been made. \n\n" +
        "Thank you for using our services,\nIDG staff interns";
      break;
    case "calibrate":
      mailMessage = `Un message en anglais va suivre/A message in English will follow\n\n
Bonjour,\n
Il est temps de recalibrer vos outils.\n
Merci d'avoir utilisé nos services,\nstagiaires du personnel IDG

Hello,\n
The time has come to re-calibrate your tools! Please take time to re-calibrate your items and update their listings on the site.\n
Thank you for using our services,\nIDG staff interns`;
      break;
  }
  transporter
    .sendMail({
      from: "IDG - Inventory Database Grabber",
      to: requestEmail,
      subject: "Your request has been sent.",
      text: mailMessage,
      html: 'Embedded image: <img src="cid:CAElogo" alt="CAE logo"/>',
      attachments: [
        {
          filename: "logo.png",
          path: "IDG-sitesrcassetsCAE.svg",
          cid: "CAElogo", // same cid value as in the html img src
        },
      ],
    })
    .then((info) => {
      console.log("Message sent: %s", info.messageId);
      // Preview the stored message in Ethereal’s web UI
      console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
    })
    .catch(console.error);
}
export default sendValidation;
