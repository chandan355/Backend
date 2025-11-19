import mongoose  from "mongoose";

const todo= new mongoose.Schema({

    content:{
        type:String,
        required:true,
    },
    complete:
    {
        type:String,
        default:false
    },
    createBy:
    {
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    },
    subTodos:
    [
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"subTodo"
        }
    ]
},{timestamps:true})

export const Todo= mongoose.model("todo",todo)