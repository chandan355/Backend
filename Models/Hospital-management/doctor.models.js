import mongoose from "mongoose";

const doctorSchema= new mongoose.Schema({

    name:
    {
        type:String,
        required:true,
    },
    Salary:
    {
        type:true,
        required:true,
    },
    qulification:{

        type:true,
        required:true,

    },
    exprienceInYears:
    {
        type:Number,
        default:0
    },
    worksInHospitals:
    {
        type:mongoose.Schema.Types.ObjectId,
        ref:"doctor"
    }
},{timestamps:true})

export const doctor=mongoose.model("doctor",doctorSchema);