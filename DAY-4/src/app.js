// server create karna
// server ko config karna


const express = require("express")

const app = express()

const notes = [{
    title: "test title 1", 
    description: "test description 1"
}]
app.get("/", (req, res) => {
    res.send("hello world")
})

app.post("/notes", (req, res) => {
    console.log(req.body)

    res.send("note created")
})


module.exports = app