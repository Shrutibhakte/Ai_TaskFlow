import {Router} from "express";
import Task from "../models/Task.js";
import auth from "../middleware/auth.js";

const router=Router(); router.use(auth);
router.get("/",async(req,res)=>{try{
 const {search,status,priority,sort="createdAt"}=req.query; const q={user:req.userId};

 if(status) q.status=status; if(priority) q.priority=priority;
 if(search) q.$or=[{title:{$regex:search,$options:"i"}},{description:{$regex:search,$options:"i"}},{category:{$regex:search,$options:"i"}}];
 const allowed=["createdAt","dueDate","priority","title"]; const sortBy=allowed.includes(sort)?sort:"createdAt";
 res.json(await Task.find(q).sort({[sortBy]:sortBy==="createdAt"?-1:1}));
 }catch{res.status(500).json({message:"Could not load tasks"});}});
 
router.post("/",async(req,res)=>{try{const {title}=req.body;if(!title?.trim())return res.status(400).json({message:"Task title is required"});
 res.status(201).json(await Task.create({...req.body,title:title.trim(),user:req.userId}));}catch(e){res.status(400).json({message:e.message});}});
router.patch("/:id",async(req,res)=>{try{const task=await Task.findOneAndUpdate({_id:req.params.id,user:req.userId},req.body,{new:true,runValidators:true});if(!task)return res.status(404).json({message:"Task not found"});res.json(task);}catch(e){res.status(400).json({message:e.message});}});
router.delete("/:id",async(req,res)=>{try{const task=await Task.findOneAndDelete({_id:req.params.id,user:req.userId});if(!task)return res.status(404).json({message:"Task not found"});res.json({message:"Task deleted"});}catch{res.status(500).json({message:"Delete failed"});}});
router.post("/ai/breakdown",async(req,res)=>{const title=(req.body.title||"").trim();if(!title)return res.status(400).json({message:"Enter a task title"});
 // Local mock AI: no API key required. Replace this function with an LLM provider when configured.
 const steps=[`Clarify the expected result for: ${title}`, "List the resources and information you need", "Complete the first small action", "Review the result and mark the task complete"];
 res.json({source:"mock-ai",steps,note:"Demo suggestions generated locally. Connect an AI provider for model-generated steps."});});
export default router;