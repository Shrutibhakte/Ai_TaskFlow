import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
 user:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true,index:true},
 title:{type:String,required:true,trim:true,maxlength:120},
 description:{type:String,default:""}, category:{type:String,default:"General"},
 priority:{type:String,enum:["Low","Medium","High"],default:"Medium"},
 status:{type:String,enum:["Pending","In Progress","Completed"],default:"Pending"},
 dueDate:{type:Date,default:null}, tags:{type:[String],default:[]}
},{timestamps:true});

export default mongoose.model("Task",taskSchema);