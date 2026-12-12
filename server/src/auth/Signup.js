import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import bcrypt from "bcrypt";

export const Signup = async (req, res) => {
  try {
    const { name, email, password, age, role } = req.body;

    let isCheckEmail = await User.findOne({ email });

    if (isCheckEmail) {
      return res
        .status(401)
        .json({ message: "Bu email oldin ro'yhatdan o'tilgan" });
    }

    let hashPasword = await bcrypt.hash(password, 16);
    let Role = role ? "admin" : "user";

    let token = await jwt.sign(
      { name, email, role: Role, age },
      process.env.SECRET_KEY,
    );

    let newUser = await User.create({
      name,
      email,
      password: hashPasword,
      age,
      role: Role,
    });

    return res
      .status(201)
      .json({ message: "Ro'yxatdan o'tildi", user: newUser, token });
  } catch (err) {
    console.log(err);

    return res.status(500).json("Failed server");
  }
};
