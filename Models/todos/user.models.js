import mongoose  from "mongoose";                                                                                     

const userSchema= new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true,
        lowercase:true
    },
    email:
    {
        type:String,
        require:true,
        unique:true,

    },

    password:
    {
        type:String,
        require:true
    }
})


export const User= mongoose.model("user",userSchema)