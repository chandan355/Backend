import mongoose  from "mongoose";                                                                                     

const userSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true,
        lowercase:true
    },
    email:
    {
        type:String,
        required:true,
        unique:true,

    },

    message:
    {
        type:String,
        require:true
    },

     phone:
    {
        type:String,
        require:true
    }
})

 const User= mongoose.model("mongoose",userSchema)

export default User;