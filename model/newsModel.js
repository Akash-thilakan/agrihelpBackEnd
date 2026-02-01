const mongoose = require("mongoose")
const newsSchema = new mongoose.Schema({
    headline: String,
    description: String,
    date: {
        type: Date,
        default: Date.now
    }
});
const news = mongoose.model("news", newsSchema)
module.exports = news