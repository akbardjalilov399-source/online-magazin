
import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import user from "../routes/userRoute.js";
import category from "../routes/categoryRoute.js";
import product from "../routes/productRoute.js";
import cors from "cors";
import rateLimit from "express-rate-limit";
import helmet from "helmet";

dotenv.config();

let app = express();

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

app.use(express.json());

app.use(helmet());

app.use("/api/v1", user);
app.use("/api/v1", category);
app.use("/api/v1", product);

let mongo_url = process.env.MONGODB_URL.replace(
  "<db_password>",
  process.env.MONGODB_PASSWORD
);

mongoose
  .connect(mongo_url)
  .then(() => {
    console.log("Mongodb ulandi!");
  })
  .catch((err) => {
    console.log(`Mongo db ulanmadi!: ${err}`);
  });

let PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Create run server ${PORT}`);
});
