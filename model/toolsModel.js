const mongoose = require("mongoose")

const toolSchema = new mongoose.Schema({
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
const tools = mongoose.model("tools", toolSchema)
module.exports = tools