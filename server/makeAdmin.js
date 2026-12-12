
import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./src/models/userModel.js";

dotenv.config();

const email = "akbardjalilov399@gmail.com";

async function makeAdmin() {
  try {
    const mongoUrl = process.env.MONGODB_URL.replace(
      "<db_password>",
      process.env.MONGODB_PASSWORD
    );

    await mongoose.connect(mongoUrl);

    const user = await User.findOneAndUpdate(
      { email },
      { $set: { role: "admin" } },
      { new: true }
    );

    if (!user) {
      console.log("Bu email bilan foydalanuvchi topilmadi!");
    } else {
      console.log("Muvaffaqiyatli! Admin tayinlandi.");
      console.log({
        email: user.email,
        role: user.role
      });
    }
  } catch (error) {
    console.log("Xatolik:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

makeAdmin();
