import express from 'express';
import dbConnection from './dbConnect.js';
const app = express()
const port = 8000;











app.use(express.json())

app.get("/student-read",async (req, res) => {

  let myDB=await dbConnection();
  let studentCollection=myDB.collection("student")
  let data=await studentCollection.find().toArray()
  
  let resobj = {
    Satus: 1,
    msg: "Student List",
   data

  }
  res.send(resobj)
})

app.post("/student-insert", async (req, res) => {

  let myDB = await dbConnection();
  let studentCollection = myDB.collection("student")
  // let obj={
  //   sName:req.body.sName,
  //   sEmail:req.body.sEmail

  // }

  const { Name, Email } = req.body
  let obj = { Name, Email }

  console.log(obj)


  let insertRes = await studentCollection.insertOne(obj)

  let resobj = {
    Satus: 1,
    msg: "Data insert",
    insertRes

  }
  res.send(resobj)
})
app.listen(port, () => {
})