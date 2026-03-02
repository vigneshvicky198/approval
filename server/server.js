import express from "express";
import cors from "cors";
import requestRoutes from "./routes/requestRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/requests", requestRoutes);

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});