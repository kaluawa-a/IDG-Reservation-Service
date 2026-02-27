import express from "express";
import cors from "cors";
import Tool_data from "./routes/tool.js";
import emailRoutes from "./routes/mail.js";

const PORT = process.env.PORT || 5050;
const app = express();

app.use(cors());
app.use(express.json());
app.use("/tool", Tool_data);
app.use("/api", emailRoutes);

// Start the express server
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
