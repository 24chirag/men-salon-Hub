const mongoose = require('mongoose');

//connect to mongodb database
const connectionDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URL,
        {});
        console.log("Connected to MongoDB database successfully");

    }catch(err){
        console.log("Error connecting to database", err);
    }
}

module.exports = connectionDB;