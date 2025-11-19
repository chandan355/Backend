import mongoose from 'mongoose'
import mangooes from 'mongoose'

const categorySchema= new mangooes.Schema({

    name:
    {
        type:String,
        required:true
    }
},{timestamps:true})

export const Category=mongoose.model('Category',categorySchema)