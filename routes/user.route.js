const express = require("express");
const router = express.Router();
const path = require("path");

//SEND STATUS CODE AND JSON FILE
router.get( "/signin", (req,res)=>{
    res.statusCode = 202;
    res.json({
        "name":"Azmir"
    });
    res.end();
});

//SEND HTML FILE
router.get( "/register", (req,res)=>{
    res.sendFile(path.join(__dirname,"..","views","index.html"));
});
//SEND HTML FILE
router.get( "/login", (req,res)=>{
    res.sendFile(path.join(__dirname,"..","views","login.html"));
});

//QUERY PARAMETER-COLLECT DATA FROM URL http://localhost:8080/api/users/student?id=306&name=azmir
router.get("/student", (req,res)=>{
    const id = req.query.id;
    const name = req.query.name;
    res.send(`Id is: ${id} and name is: ${name}`);
});
//QUERY PARAMETER METHOD 2-COLLECT DATA FROM URL http://localhost:8080/api/users/student?id=306&name=azmir
router.get("/student", (req,res)=>{
    const {id,name} = req.query;//SINGLE LINE DATA COLLECTION
    res.send(`Id is: ${id} and name is: ${name}`);
});

//ROUTE PARAMETER-COLLECT DATA FROM ROUTE PARAMETER http://localhost:8080/api/users/student/id/306/name/azmir
router.get( "/student/id/:id/name/:name", (req,res)=>{
    const id = req.params.id;
    const name = req.params.name;
    res.send(`Id is: ${id} and name is: ${name}`);
});

//GET DATA FROM HEADER http://localhost:8080/api/users/ test in postman with header values
router.get("/", (req,res)=>{
    const id = req.header("id");
    const name = req.header("name");
    res.send(`Id is: ${id} and name is: ${name}`);
});

//REDIRECT TO ANOTHER URL
router.get( "/delete", (req,res)=>{
    //res.send("I AM A delete REQUEST");
    res.redirect("/api/users/login");
    res.end();
});



module.exports = router;