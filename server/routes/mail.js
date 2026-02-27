import express from "express";
import sendValidation from "../nodemailer.js";

const router = express.Router();

router.post("/send-email", (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).send("Missing email");
  sendValidation(email, mailEvent);
  res.status(200).send("Email sent");
});

export default router;
