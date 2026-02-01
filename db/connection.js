const mongoose = require("mongoose")
const connectionString = process.env.DATABASE

mongoose.connect(connectionString).then(res => {
    console.log("mongo db connected successfully");

}).catch(err => {
    console.log(`mongo db connection failed duw to ${err}`);

})