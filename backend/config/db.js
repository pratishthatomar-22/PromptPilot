const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);


const mongoose = require("mongoose");

const connectDB = async () => {  //Function responsible for connecting database
    try {
        await mongoose.connect(process.env.MONGO_URI); //mongoose.connect(), Establishes MongoDB connection and process.env.MONGO_URI Reads database URL from .env
        console.log("MongoDB Connected Successfully");
    } catch (error) {
        console.log("MongoDB Connection Failed:", error.message);
        process.exit(1); //Stops the application if database connection fails
    }
};

module.exports = connectDB;