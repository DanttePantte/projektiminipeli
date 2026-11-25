const express = require("express")
const cors = require("cors")
const app = express() 

const scoreRouter = require("./controllers/scores")

app.use(cors())
app.use(express.json())

app.use("/api/score", scoreRouter)

module.exports = app