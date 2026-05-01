const mongoose = require("mongoose");
const dns = require("node:dns/promises");
const{ log } = require('node:console');
dns.setServers(["1.1.1.1"]);

 async function connectToDatabase () {
  try{
   
    await mongoose.connect(process.env.DB_URL);
    console.log("Database connected successfully");
  
  } catch(error){
    console.log("error connecting to MongoDB:",error);
    
  }
  
}

module.exports = { connectToDatabase};