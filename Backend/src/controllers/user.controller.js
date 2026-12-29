import { User } from "../models/user.model.js";
const registerUser = async (req, res) => {

  const { username, email, password } = req.body ?? {};
  if (typeof (username) !== "string"
    || typeof (email) !== "string"
    || typeof (password) !== "string") {
    return res.status(400).json({ "message": "username,email and password must be string" })
  }

  if (username.trim() === "" || email.trim() === "") {
    return res.status(400).json({ "message": "username and email cannot be empty" });
  }

  if (password.length < 8)
    return res.status(400).json({ "message": "Password should atleast contain 8 characters" })

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({ "message": "invalid email format" })
  }
  try{
    const details = { username, email, password };
    const user = await User.create(details);
    return res.status(201).json({ "message": "user created successfully",
        "data": {
          "id": user.id,
          "username": user.username,
          "email":user.email
      }});
  }
  catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({"message": "username or email already exists"});
    }
    console.error(error);
    return res.status(500).json({ "message": "internal server error" });
  }
}

export { registerUser };