const mongoose = require("mongoose")

const cropSchema = new mongoose.Schema({
    productName: {
        type: String,
        required: true,

    },

    category: {
        type: String,
        required: true,

    },

    price: {
        type: Number,
        required: true
    },

    unit: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    uploadImage: {
        type: String,
        default: "",
        required: true
    },
    userMail: {
        type: String,
        required: true
    },
    boughtBy: {
        type: String,
        default: ""
    }
})
const crops = mongoose.model("crops", cropSchema)
module.exports = crops