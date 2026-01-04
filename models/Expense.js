import mongoose from "mongoose";
const {Schema}=mongoose;

const expenseSchema = new Schema(
    {
        title:{
            type:String
        },
        amount:{
            type:Number
        },
        category:{
            type:String
        },
    },
    {
        timesteps:true
    }
)
export default mongoose.model("expensedetails",expenseSchema)