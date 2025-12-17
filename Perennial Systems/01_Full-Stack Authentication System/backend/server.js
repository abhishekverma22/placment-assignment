import dotenv from "dotenv";
dotenv.config();
import express from "express";
import connectDB from "./src/configs/connectDB.js";
import authRouter from "./src/routes/authRouter.js";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();
const PORT = process.env.PORT;

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);

app.use(cookieParser());

app.use(express.json());

app.get("/test", (req, res) => {
  res.status(200).json({ msg: "This is test route.." });
});

app.use("/api/auth", authRouter);

connectDB().then(() => {
  app.listen(PORT, () =>
    console.log("Server is running on Port number ", PORT)
  );
});
