const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // process.env.MONGO_URI should end with /project-1
        await mongoose.connect(process.env.MONGO_URI,{
            dbName:'project-1'
        });
        console.log(" Connected to MongoDB ")
    } catch (err) {
        console.error("❌ Connection error:", err.message);
        process.exit(1);
    }
};

module.exports = connectDB;