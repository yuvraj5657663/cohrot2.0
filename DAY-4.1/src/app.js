/*
server create karna
server ko congig karna 

*/


const express = require("express")

const app = express()

const notes = [
    {
        title: "test  title 1 ", 
        description: "test description"
    }
]

app.get("/", (req, res) => {
    res.send("hello world")
})


app.post("/notes", (req, res) => {
  console.log(req.body);

  res.send("note created");
});

app.get("/notes", (req, res) => {
    console.log(req.body)

    res.send("note created")
})


module.exports = app