import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
    productId: {
        type:mongoose.Schema.Types.ObjectId,
        ref:"Product"

    },
    quantity:
    {
        type:'number',
        required:true
    }
})

const orderSchema = new mongoose.Schema({
    orderPrice:
    {
        type: Number,
        required: true
    },
    customer:
    {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    orderItem:
    {
        type: [orderItemSchema]
    },
    adress:
    {
        type:String,
        required:true
    },
    status:
    {
        type:String,
        enum:["PEDING","CANCELLED","DELIVERED"],
        default:"PENDING"
    },
      age:
    {
        type:String,
        required:true
    }

}, { timestamps: true })

export const Order = mongoose.model("Order", orderSchema)