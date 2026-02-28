const mongoose = require("mongoose");
const dotenv = require("dotenv");


dotenv.config({path:"./config/config.env"});
const uri = process.env.DB;

async function connectToDb() {
    try{
        await mongoose.connect(uri);
        //  console.log(db);
        console.log("Database Connected Successfully");
        // console.log(uri);
    }catch(error){
        console.log(error.message);
    }
}

module.exports = connectToDb;