import express from "express";
import mongoose from "mongoose";

const app = express();
const PORT = 6969;

mongoose.connect("mongodb+srv://eusuntandreeac_db_user:sPTSHFMal0galeeA@it.muckhba.mongodb.net/").then(() =>{
    console.log("da ma daa");
}).catch((e) =>{
    console.log(e);
})

const userSchema = new mongoose.Schema({
    name: String,
    parola: String,
})

const userModel = new mongoose.model("user", userSchema);

app.post("/user-post", (req, res) => {
    
    userModel.create({
        name: req.body.name,
        parola: req.body.parola
    })

    res.status().send()
})

app.listen(PORT, () => {
    console.log("Viata de caine");
})