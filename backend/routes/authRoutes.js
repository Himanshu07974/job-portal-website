const express = require("express");
const router = express.Router();
const { UserModel } = require("../models/User");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();
const bcrypt = require("bcrypt");
const authMiddleware = require("../middleware/authMiddleware");
const saltRounds = 10;

router.post("/signup", async (req, res) => {
  try {
    const { name, email, role } = req.body;
    const password = req.body.password;
    const salt = bcrypt.genSaltSync(saltRounds);
    const hash = bcrypt.hashSync(password, salt);
    const user = new UserModel({
      name,
      email,
      password: hash,
      role,
    });
    await user.save();
    res.status(200).json({
      message: "You are Signed Up",
    });
  } catch (error) {
    console.log(error);
    res.json({
      message: "Server Error",
    });
  }
});

router.post("/signin", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.json({
        message: "Invalid Credentials",
      });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({
        message: "Invalid credentials",
      });
    }
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET
    );
    console.log(token);
    res.json({
      token,
      message: "Login Successfully",
    });
  } catch (error) {
    res.json({
      message: "Invaild Credentials",
    });
  }
});
router.get('/protected-route',authMiddleware,(req,res)=>{
    res.json({
        user:req.user
    })
})

module.exports = router;
