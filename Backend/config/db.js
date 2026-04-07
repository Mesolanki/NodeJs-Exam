const mongoose = require("mongoose")

const DB_URI = "mongodb://localhost:27017/TaskManagement"

mongoose.connect(DB_URI)
   
    
mongoose.connection.on("connected", () => {
    console.log("Successfully connected to MongoDB")
})
