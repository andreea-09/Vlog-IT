import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
const PORT = 6969;

app.use(cors())
app.use(express.json())



mongoose.connect("mongodb+srv://eusuntandreeac_db_user:sPTSHFMal0galeeA@it.muckhba.mongodb.net/").then(() =>{
    console.log("da ma daa");
}).catch((e) =>{
    console.log(e);
})

const userSchema = new mongoose.Schema({
    name: String,
    telefon: String,
    mail: String,
    parola: String,
    confPass: String
})

const userModel = new mongoose.model("user", userSchema);

app.post("/user-post", (req, res) => {

    console.log(req.body);
    userModel.create({
        name: req.body.name,
        telefon: req.body.telefon,
        mail: req.body.mail,
        parola: req.body.parola,
        confPass: req.body.confPass
    })

    res.status(200).send()
})

app.listen(PORT, () => {
    console.log("Viata de caine");
})