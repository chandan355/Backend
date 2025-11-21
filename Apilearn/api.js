// app.get("/student-read",async (req, res) => {

//   let myDB=await dbConnection();
//   let studentCollection=myDB.collection("student")
//   let data=await studentCollection.find().toArray()
  
//   let resobj = {
//     Satus: 1,
//     msg: "Student List",

//    data

//   }
//   res.send(resobj)
// })

// app.post("/student-insert", async (req, res) => {

//   let myDB = await dbConnection();
//   let studentCollection = myDB.collection("student")
//   // let obj={
//   //   sName:req.body.sName,
//   //   sEmail:req.body.sEmail
//   // }

//   let user={
//     name:req.body.users,
//       email:req.body.users
//   }

  


 
//   const {name,email}=req.body
//     const student = {
//     name: name,
//     email: email
//   };

 
   



  
//  let pari=  await studentCollection.insertOne(user)
//  let fit=  await studentCollection.insertOne(student)


//   let resobj = {
//     Satus: 1,                  
//     msg: "Data insert",
                                     
//     pari,
//     fit

//   }
//   res.send(resobj)
// })

// app.delete("/student-delete/:id",async(req,res)=>
// {
//   let myDB=dbConnection();
//   let studentCollection=(await myDB).collection("student")
//   let {id}=req.params;
//   let deldata=await studentCollection.deleteOne({_id: new ObjectId(id)})

//   let resobj={
//     status:1,
//     msg:"delete data",
//     deldata

//   }
//   res.send(resobj)
// })


// app.put("/update-data/:id",async(req,res)=>
// {
  
//   const {name,email}=req.body
//     const student = {
//     name: name,
//     email: email
//   };


//   let myDB=dbConnection();
//   let studentCollection=(await myDB).collection("student")
//   const {id}=req.params
//   let update=await studentCollection.updateOne({_id:new ObjectId(id)},{$set:{name,email}})

//     let upd={
//     status:1,
//     msg:"update data",
//    update

//   }
//   res.send(upd)

// })
// app.listen(port, () => {
// })