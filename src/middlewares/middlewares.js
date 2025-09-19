
import { auth } from "express-oauth2-jwt-bearer";
import axios from "axios";
import {ifUserExists} from "../utils/utils.js"

export const jwtCheck = auth({
audience:'https://text-to-learn/api',
  issuerBaseURL: "https://dev-mug1nnauc1ngm6kh.us.auth0.com/",
  tokenSigningAlg: "RS256",
});

export const fetchUserInfo = async (req, res, next) => {
  try {
    if (!req.auth || !req.auth.token) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const accessToken = req.auth.token;
    const response = await axios.get(
      "https://dev-mug1nnauc1ngm6kh.us.auth0.com/userinfo",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    const existingUser = await ifUserExists(response.data.sub)
    if (!existingUser) {
      return res.status(200).json({ registered: false, user:response.data });
    }

    req.user = response.data;
    next();
  } catch (err) {
    console.error("❌ Error fetching user info:", err.message);
    res.status(401).json({ error: "Invalid or expired token" });
  }
};