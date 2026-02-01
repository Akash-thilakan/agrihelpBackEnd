const mongoose = require("mongoose");

const tipsSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true
    },

    imageUrl: {
        type: String,
        required: true
    }
});
const tips = mongoose.model("tips", tipsSchema)
module.exports = tips