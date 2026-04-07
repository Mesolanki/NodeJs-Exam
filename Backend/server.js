require('dotenv').config()
const express = require("express")
const app = express()
const db = require('./config/db') 
const userRoute = require("./Routes/UserRoute")
const taskRoute = require("./Routes/TaskRoute")
const cors = require("cors")

app.use(cors())
app.use(express.json())

app.use("/user", userRoute)
app.use("/tasks", taskRoute)


app.use((req, res) => {
    res.send({ message: "Endpoint not found" });
});

const PORT = process.env.PORT || 8050
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})
