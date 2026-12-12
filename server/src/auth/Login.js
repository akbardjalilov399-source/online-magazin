import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import bcrypt from "bcrypt";

export const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    let findUser = await User.findOne({ email });
    if (!findUser) {
      return res
        .status(401)
        .json({ message: "Bu email oldin ro'yhatdan o'tilmagan" });
    }

    console.log(findUser);

    let match = await bcrypt.compare(password, findUser.password);
    if (!match) {
      return res.status(404).json({ message: "Paroliz xato!" });
    }

    let token = await jwt.sign(
      {
        name: findUser.name,
        email: findUser.email,
        role: findUser.role,
        age: findUser.age,
      },
      process.env.SECRET_KEY,
    );

    return res.status(200).json({ user: findUser, token });
  } catch (err) {
    console.log(err);
    return res.status(500).json("Failed server");
  }
};
