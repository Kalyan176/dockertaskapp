const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


const app = express();

app.use(cors());
app.use(express.json());


// MongoDB connection
mongoose.connect("mongodb://mongo:27017/tasks")
.then(()=>{
    console.log("MongoDB Connected");
})
.catch(err=>{
    console.log(err);
});


// Schema

const Task = mongoose.model(
    "Task",
    {
        title:String
    }
);


// Get tasks

app.get("/tasks", async(req,res)=>{

    const tasks = await Task.find();

    res.json(tasks);

});



// Add task

app.post("/tasks", async(req,res)=>{

    const task = new Task({
        title:req.body.title
    });

    await task.save();

    res.json(task);

});



// Delete task

app.delete("/tasks/:id",async(req,res)=>{

    await Task.findByIdAndDelete(req.params.id);

    res.json({
        message:"Deleted"
    });

});



app.listen(5000,()=>{

console.log("Server running on port 5000");

});