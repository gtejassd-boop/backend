import express from "express";
import {createExpense, displayData,singleView,deleteData, updateData} from "../controller/Expensecontrol.js";

//instance
const router=express.Router();

//routes
//instance.HttpMethod('path',handler)
router.post('/add',createExpense);
router.get('/view',displayData);
router.get('/singleView',displayData);
router.get('/singleView/:id',singleView);
router.delete('/deletedata/:id',deleteData);
router.put('/updateData/:id',updateData);
export default router;


