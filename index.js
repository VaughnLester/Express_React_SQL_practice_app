const express = require("express"); //declaring express module 

const app = express(); //app is used for all server handling 

app.listen(3000, ()=> console.log("Express server is running on 3000")); //connecting to server

app.get('/', (req, res)=>{ //creating a get route
    res.send('Hello, forward slash route');
})

app.get('/about', (req, res)=>{ //creating a get route
    res.send('About route');
    res.sendFile();
})