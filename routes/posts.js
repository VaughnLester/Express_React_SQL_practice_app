const express = require("express");
const router = express.Router(); //using here because "app" is not accessible (definded in index.js)
const path = require("path");
const mysql = require("mysql2/promise");

// db.js


// Create a connection pool (recommended)
const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "moths63W84fg",
  database: "digital_portfolio",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});


//creating server api manaully:
router.get('/projectAPI', async (req, res)=>{ //creating a get route
  try {
    const [rows] = await pool.query("SELECT * FROM projects");
    res.json(rows); // send JSON to frontend
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err });
  }
});

router.get('/testpage', (req, res)=>{
    res.send("Hello from the Express Backend!!");
})

router.get('/', (req, res)=>{ //creating a get route
    res.status(200).sendFile(path.join((__dirname), "HTML_Pages", "about.html")); //__dirname is the current directory you are in!
})

//creating a static server api to autoload file responses:
//setup static folder to handle multiple html pages more efficiently
router.use(express.static(path.join((__dirname), "HTML_Pages"))) //this is a middleware (between request and response) that assists with route handling, now every page in this folder will load in the browswer automatically (full name must be specified). This is an exazmple of a static server, unchanging.

//example JSON server api:
let data = [
    {id: 1, name: "Tom"},
    {id: 2, name: "Fred"},
    {id: 3, name: "Jerry"}
]

router.get("/", (req,res)=>{
    res.status(200).json(data);
})
//use POSTMAN to test all requests (POST, DELETE, UPDATE, READ) such as the one above, faster than in the browser!

module.exports = router; //enabling usage of router in other files  