import Expense from "../models/Expense.js";

export const  createExpense=async(req,res)=>{
    try {
        const{title,amount,category}=req.body;
        const newExpense = await Expense.create({
            title:title,
            amount:amount,
            category:category
        })
        res.json({
            message:"data inserted sucessfully",
            success:true
        })
        
    } catch (error) {
        console.log(error)
        res.json({
            message:"server error",
            success:false
        })

        
    }
}

export const displayData = async(req,res)=>{
    try{
        const Expensedata = await Expense.find();
        res.json({
            message:"hurrry",
            success:true,
            data:Expensedata
        })
    }catch(error){
        res.json({
            message:"error occurs",
            success:false,
        })
         
    }
}

export const singleView=async(req,res)=>{
    try {
        const id=req.params.id;
        const User=await Expense.findById(id);
        res.json({
            success:true,
            message:"i got data",
            data:User
        })
    } catch (error) {
        console.log(error)
        res.json({
            success:false,
            message:"i got error",
        
    })
}
}
export const deleteData=async(req,res)=>{
    try{
        const id =req.params.id;
        const deleteData=await Expense.findByIdAndDelete(id);
        res.json({
            success:true,
            message:"data deleted",
        })
    }catch(error){
        res.json({
            success:false,
            message:"i got error",
    })
}
}
export const updateData=async(req,res)=>{
    try{
        const id =req.params.id;
        const {title,amount,category}=req.body
        const updateData=await Expense.findByIdAndUpdate(id,req.body,{new:true});
        res.json({
            success:true,
            message:"data updated",
            data:updateData
        })
    }catch(error){
        console.log(error)
        res.json({
            success:false,
            message:"i got error",
    })
}
}
