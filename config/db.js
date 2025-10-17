const mongoose = require("mongoose")

const dbconnect =async()=>{
    await mongoose.connect("mongodb://localhost:27017/movie")
    console.log("database is connect")
}

module.exports={dbconnect}