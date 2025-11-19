import mongoose  from "mongoose";


const subtodo=new mongoose.Schema({

    content:{
        type:String,
        required:true
    },
    completed:
    {
        type:Boolean,
        default:false
    },
    createdBy:
    {
        type:mongoose.Schema.Types.ObjectId,
        ref:'user'
    }
},{timestamps:true})
export const sub=mongoose.model('subTodo',subtodo)