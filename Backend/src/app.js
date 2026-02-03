const express=require("express");
const noteModel=require("./models/note.model")
const cors=require('cors')
const app=express();
app.use(cors());
app.use(express.json());





app.post('/notes', async (req,res)=>{
    const {title,description}=req.body;
   
  const note= await noteModel.create({
        title,description
    })

    res.status(201).json({
        message:"note created successfully",
        note
    })
})

app.get("/notes", async (req,res)=>{
     const notes= await noteModel.find();
     res.status(200).json({
        message:"Notes Fetched Successfully ! ",
        notes
     })
})

app.delete("/notes/:id",async(req,res)=>{
    const id=req.params.id;
    console.log(id);
    await noteModel.findByIdAndDelete(id);
    res.status(200).json({
        message:"Note Deleted successfully "
    })
})

app.patch("/notes/:id",async (req,res)=>{
    const id=req.params.id;
    const {title}=req.body;

   await noteModel.findByIdAndUpdate(id,{title});

   res.status(200).json({
    message:"Note Updated Successfully",
   })

})
module.exports=app;