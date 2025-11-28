const express = require("express");
const app = express();
const userRouter = require("./routes/user.route");

//GET JSON DATA FROM BODY http://localhost:8080/body test in postman with json data in body
const bodyParser = require("body-parser");
app.use(bodyParser.urlencoded());
app.use(bodyParser.json());

app.post("/body", (req,res)=>{
    const name = req.body.name;
    res.send(`Name is: ${name}`);
});

//HANDLE ROUTES FROM ROUTES/USER.ROUTE
app.use( "/api/users", userRouter );

//DEFAULT HOME ROUTE
app.get( "/", (req,res)=>{
    //res.send("I AM A GET REQUEST from home");
    res.json(
        {
  "success": true,
  "message": "Profile data retrieved successfully!",
  "data": {
    "_id": "692964d8c8810568e239c4f4",
    "auth": {
      "_id": "692964d7c8810568e239c4f2",
      "email": "hepoya8132@badfist.com",
      "isProfile": true,
      "role": "BUSINESS"
    },
    "category": "Electronics",
    "name": "TechMart BD",
    "tagLine": "Quality products guaranteed",
    "description": "We sell high-quality electronic gadgets and accessories.",
    "coverImage": "public/images/screenshot-2025-11-27-114913-1764320471412.png",
    "businessPhoneNumber": "+8801712345678",
    "businessEmail": "contact@techmartbd.com",
    "businessWebsite": "https://www.techmartbd.com",
    "locations": [
      "Dhaka",
      "Chattogram",
      "Sylhet"
    ],
    "createdAt": "2025-11-28T09:01:12.077Z",
    "updatedAt": "2025-11-28T09:01:12.077Z"
  }
}
    );
    res.end();
});
//WRONG HTTP ROUTE
app.use( (req,res)=>{
    res.send("404 Page Not Found!");
    res.end();
});

module.exports = app;