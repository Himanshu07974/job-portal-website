const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();
const mongoConnet = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log('Mongo Connected');
  } catch (error) {
    console.log(error)
  }
};
module.exports = {
  mongoConnet,
};
