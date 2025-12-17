import express from "express";
import connectDB from "./configs/connectDB.js";
import analyticsRouter from "./routes/analytics.routes.js";

const app = express();
app.use(express.json());

app.use("/api/analytics", analyticsRouter);

connectDB().then(() => {
  app.listen(3000, () => console.log("Server running on port 3000"));
});
