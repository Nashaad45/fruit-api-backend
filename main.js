const express = require("express");
const mongoose =require("mongoose");
const bodyparser = require('body-parser');
require("dotenv").config();


const {connectToDatabase} = require("./databases/connect");

const app = express();
// middleware
app.use(bodyparser.json());
app.use(bodyparser.urlencoded({ extended: true }));

const fruitRoutes =require('./routes/appRoutes');
app.use('/api',fruitRoutes);



// test route
app.get("/", function (req, res) {
  res.send("welcome to our server");
});

// connect DB
 connectToDatabase();

 
app.listen(3000,function(){
 
    console.log("my server runs on port 3000");

},);