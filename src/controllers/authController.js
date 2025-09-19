import { User } from "../models/user.js";

// Signup logic
export const signup = async (req, res, next) => {
  try {
    console.log("📥 Received body:", req.body);
    const { user } = req.body;

    if (!user || !user.sub) {
      return res.status(400).json({ error: "Invalid Auth0 profile" });
    }

    const existingUser = await User.findOne({ sub: user.sub });

    if (!existingUser) {
      const newUser = new User({
        sub: user.sub,
        email: user.email,
        name: user.name,
        picture: user.picture,
      });

      await newUser.save();
      return res
        .status(201)
        .json({ message: "User registered successfully", user: newUser });
    }

    return res.status(200).json({ error: "User already registered" });
  } catch (error) {
    console.error("❌ Error in signup:", error.message);
    next(error);
  }
};