import jwt from "jsonwebtoken";
import { envProvider } from "./envProvider.js";

const createTokenAndSaveCookie = (userId, res) => {
  const token = jwt.sign({ userId }, envProvider.jwt_secret, {
    expiresIn: "10d",
  });
  res.cookie("jwt", token, {
    httpOnly: true, // xss
    secure: true,
    sameSite: "strict", // csrf
  });
};
export default createTokenAndSaveCookie;
