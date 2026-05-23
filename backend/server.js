const express = require("express")
const mongoose = require("mongoose")

require("dotenv").config()

const cors = require("cors")

const app = express()
mongoose.connect(process.env.MONGO_URI)

.then(() => {
  console.log("MongoDB Connected ✅")
})

.catch((error) => {
  console.log(error)
})

app.use(cors())

app.get("/", (req, res) => {

  res.send("Dream Journal Backend Running 🚀")

})

app.listen(5000, () => {

  console.log("Server running on port 5000")

})