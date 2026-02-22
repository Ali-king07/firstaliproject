require('dotenv').config()
const express = require('express')
const app = express()

const port = process.env.PORT || 4000   // 👈 ye zaroori hai

app.get('/ali', (req, res) => {
    res.send("Hy ali kya haal he")
})

app.get('/bhai', (req, res) => {
    res.send("ha bhai bol")
})

app.listen(port, () => {
    console.log("Server running on port", port)
})