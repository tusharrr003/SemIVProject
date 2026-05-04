const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // Serve index.html

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/cfgDB")
.then(()=>console.log("MongoDB Connected"));

// Schema
const HistorySchema = new mongoose.Schema({
    input: String,
    output: String
});

const History = mongoose.model("History", HistorySchema);


// SAVE DATA
app.post("/save", async (req,res)=>{
    const data = new History(req.body);
    await data.save();
    res.send("Saved");
});

// GET DATA
app.get("/history", async (req,res)=>{
    const data = await History.find();
    res.json(data);
});

// DELETE ONE
app.delete("/delete/:id", async (req,res)=>{
    await History.findByIdAndDelete(req.params.id);
    res.send("Deleted");
});

// CLEAR ALL
app.delete("/clear", async (req,res)=>{
    await History.deleteMany({});
    res.send("Cleared");
});

app.listen(3000, ()=>console.log("Server running on port 3000"));