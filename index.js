const express = require("express"); //declaring express module 
const path = require("path"); //used to help with file paths 
const app = express(); //app is used for all server handling 
const posts = require("./routes/posts"); //the file that has all api routes, created separately to keep the index.js file clean! (same process!)
const cors = require("cors");


app.use(cors());

//Routes
app.use("/", posts);
app.use("/about", posts); //defning the routes that are coming from the routes/posts.js file!
app.use("/api/students", posts);


//environmental variables created in .env file!
//must define this file in the package.json file for it to work!
const port = process.env.PORT; //from the env file, create a fallback just in case the variable is not found 
app.listen(port, ()=> console.log(`Express server is running on ${port}`)); //connecting to server





