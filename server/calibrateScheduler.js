import { apiSend } from "./api";

export async function checkAndSendEmail() {
  const now = new Date();
  const isEndOfYear = now.getMonth() === 11 && now.getDate() === 31; // December 31

  if (isEndOfYear) {
    try {
      await apiSend("/api/send-email", "POST", {
        email: "admin@email.com",
        mailEvent: "calibrate",
      });
      console.log("Calibration reminder email sent.");
    } catch (err) {
      console.error("Failed to send email:", err);
    }
  } else {
    console.log("Not the end of the year yet. Skipping email.");
  }
}

// Check once every 24 hours
setInterval(checkAndSendEmail, 1000 * 60 * 60 * 24);
checkAndSendEmail();
