import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import user from "../routes/userRoute.js";
import category from "../routes/categoryRoute.js";
import product from "../routes/productRoute.js";
import cors from "cors";
import helmet from "helmet";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
  }),
);

app.use(express.json());
app.use(helmet());

// Test route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Online magazin API ishlayapti!",
  });
});

app.use("/api/v1", user);
app.use("/api/v1", category);
app.use("/api/v1", product);

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    const mongo_url = process.env.MONGODB_URL.replace(
      "<db_password>",
      process.env.MONGODB_PASSWORD,
    );

    await mongoose.connect(mongo_url);

    console.log("MongoDB ulandi!");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server ishlayapti: ${PORT}`);
    });
  } catch (error) {
    console.error("Server ishga tushmadi:", error);
    process.exit(1);
  }
}

startServer();
