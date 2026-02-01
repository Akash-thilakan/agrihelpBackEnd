const mongoose = require("mongoose")

const cartSchema = new mongoose.Schema({
    userMail: {
        type: String,
        required: true
    },
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        refPath: "productType",
    },
    productType: {
        type: String,
        enum: ["crops", "tools"],
        required: true
    },
    quantity: {
        type: Number,
        default: 1
    }
})
const cart = mongoose.model("cart", cartSchema)
module.exports = cart