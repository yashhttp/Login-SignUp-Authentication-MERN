const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const connectDB = async () => {
  try {
    // await mongoose.connect(process.env.DB);  // no need of extra options
    await mongoose.connect(process.env.DB, {dbName:"AUTHINMERN"});  // no need of extra options
    console.log("✅ Connected to database successfully");
  } catch (err) {
    console.error("❌ Database connection error: ", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
