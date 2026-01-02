const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require('./config/db')
const authRoutes = require("./routes/auth");
dotenv.config();
const app =express();
connectDB();
app.use(cors());
app.use(express.json());
app.use("/api/auth",authRoutes);
app.use("/api/notes", require("./routes/notes"));
app.use("/api/folders", require("./routes/folder"));
app.get("/",(req,res)=>{
  res.status(200).json({message:"MindMate AI Backend Running 🚀" })
})
const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>{console.log(`MINDMATE Backend is running on port:${PORT}`)});