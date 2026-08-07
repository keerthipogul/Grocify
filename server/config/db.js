const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb://psaikeerthi12_db_user:ri4GGsK3lij9hHMU@ac-fnk29nr-shard-00-00.zypmjc7.mongodb.net:27017,ac-fnk29nr-shard-00-01.zypmjc7.mongodb.net:27017,ac-fnk29nr-shard-00-02.zypmjc7.mongodb.net:27017/?ssl=true&replicaSet=atlas-yeey70-shard-0&authSource=admin&appName=Cluster0"
    );

    console.log("✅ MongoDB Connected Successfully!");
  } catch (error) {
    console.error("❌ Database Connection Error:");
    console.error(error);
  }
};

module.exports = connectDB;