
import jwt from "jsonwebtoken";

export const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Token mavjud emas!"
      });
    }

    const token = authHeader.split(" ")[1];

    const claims = jwt.verify(token, process.env.SECRET_KEY);

    req.user = claims;

    next();
  } catch (err) {
    return res.status(401).json({
      message: "Token noto'g'ri yoki muddati tugagan!"
    });
  }
};

export const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    return next();
  }

  return res.status(403).json({
    message: "Sizga ruxsat yo'q!"
  });
};
