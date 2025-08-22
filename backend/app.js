const express =require("express");
const app = express();
const cors = require('cors');
const mongoose =require("mongoose");
const router = require("./Routes/router");
require('dotenv').config();

mongoose.connect("mongodb+srv://tewatiapreet565:tewatiapreet565@cluster0.exyxcjw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
.then(()=>{
  console.log("Database connected")
}) 
.catch((err)=>{
console.log(err);
});

app.use(cors({
  origin:"http://localhost:5173",
  credentials:true,
}))

app.use(express.json())
 
app.use("/user",router);

app.listen(3000,()=>{
  console.log("running"); 
}); 