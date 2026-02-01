const mongoose = require("mongoose");

const vedioSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    vedioUrl: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    }
});
const vedios = mongoose.model("vedios", vedioSchema)
module.exports = vedios