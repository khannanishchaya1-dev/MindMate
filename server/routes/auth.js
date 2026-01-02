const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const protect = require("../middleware/auth");
const router = express.Router();
router.post('/register',async (req,res)=>{
  try{
    const { name, email, password } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields required" });
   

    const exists = await User.findOne({ email });
    
    if (exists)
      return res.status(400).json({ message: "Email already exists" });
   
  
  const hashedPassword = await bcrypt.hash(password, 8);
  const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({ message: "Registered", user: newUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
router.post("/login", async (req, res) => {
  try{
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");
    if (!user)
      return res.status(404).json({ message: "User not found" });

    const isPassCorrect = await bcrypt.compare(password, user.password);
    if (!isPassCorrect)
      return res.status(400).json({ message: "Invalid credentials" });
  
  const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"7d"});
  return res.json({ message: "Login Success", token, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports=router;
