
 import express from 'express';
 import mongoose from 'mongoose';
 import cors from 'cors'
 import dotenv from 'dotenv'

  dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose.connect(process.env.DBURL)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Schema
const formSchema = new mongoose.Schema({
  name: String,
  email: String,
  address: String,
  phone: String
});

// Model
const FormData = mongoose.model("FormData", formSchema);

// POST route
app.post("/api/form", async (req, res) => {
  try {
    const saved = await FormData.create(req.body);
    res.json({ success: true, data: saved });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
});

// Start server
app.listen(process.env.PORT, () =>{});


































































































 // import express from 'express';
// import mongoose from 'mongoose';
// import dotenv, { config } from 'dotenv';
// import User from './Model/user.js';


// dotenv.config();
// const app = express()


// app.use(express.json())

// app.post("/api/student",(req,res)=>
// {

//   const {sName,sEmail,sPhone,sMessage}=req.body
// let model= new User(

//   {
//     name:sName,
//     email:sEmail,
//     message:sMessage,
//     phone:sPhone
//   }
// )
 
// model.save()
// res.send(model)
// })


// mongoose.connect(process.env.DBURL).then(()=>
// {
//   console.log("coonect to mogodb")
// })
// app.listen(process.env.PORT,()=>
// {
//   console.log("server is runing on port"+process.env.PORT)
// })





















































































