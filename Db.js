import mongoose from "mongoose";
const mongo_URL="mongodb+srv://gtejassd_db_user:tejassdgowda@cluster0.vmdsvuc.mongodb.net/"

const mongoConnection=()=>{
    try{
       const connection=mongoose.connect(mongo_URL);
       console.log("Database connected")
    }catch(error){
        //console.log("error in db")
        console.log("error in db")

    }
}

export default mongoConnection;