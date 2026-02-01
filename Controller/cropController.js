const tools = require("../model/toolsModel")
const crops = require("../model/cropsModel")
const news = require("../model/newsModel")
const tips = require("../model/tipsModel")
const cart = require("../model/cartModel")
const vedios = require("../model/vedioModel")
const stripe = require('stripe')(process.env.Stripe_secret_key);

exports.getAllCropsController = async(req, res) => {
    console.log("Inside get all crops controller");
    try {
        const allcrops = await crops.find()
        const alltools = await tools.find()
        res.status(200).json({
            crops: allcrops,
            tools: alltools
        });

    } catch (error) {
        res.status(500).json(error)
    }

}


exports.getAcropController = async(req, res) => {
    console.log("inside get a crop controller");
    const { id } = req.params
    try {
        const acrop = await crops.findById({ _id: id })
        res.status(200).json(acrop)
    } catch (error) {
        res.status(500).json(error)
    }

}

exports.getAToolController = async(req, res) => {
    console.log("inside get a tool controller");
    const { id } = req.params
    try {
        const atool = await tools.findById({ _id: id })
        res.status(200).json(atool)
    } catch (error) {
        res.status(500).json(error)
    }

}

exports.addProductController = async(req, res) => {
    console.log("inside add tool controller");

    const { productName, category, price, unit, description, boughtBy } = req.body

    var uploadImage = ""
    if (req.file) {
        uploadImage = req.file.filename;
    }


    const userMail = req.payload

    console.log(productName, category, price, unit, description, boughtBy, uploadImage, userMail);

    try {
        const newProduct = new tools({
            productName,
            category,
            price,
            unit,
            description,
            boughtBy: "",
            uploadImage,
            userMail
        })
        await newProduct.save()
        res.status(200).json(newProduct)
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.getNewsController = async(req, res) => {
    console.log("inside get all news controller");

    try {
        const Allnews = await news.find()
        res.status(200).json(Allnews)
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.getAllTipsController = async(req, res) => {
    console.log("inside get all tips controller");
    try {

        const allTips = await tips.find()
        res.status(200).json(allTips)
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.AddToCartController = async(req, res) => {
    console.log("inside add to cart controller");

    console.log(req.body);

    let { productId, productType } = req.body || {}

    if (!productId || !productType) {
        return res.status(400).json("productId and productType are required")
    }
    const userMail = req.payload
    productType =
        productType === "crop" ? "crops" :
        productType === "tool" ? "tools" :
        productType;
    try {
        const existingItem = await cart.findOne({
            userMail,
            productId
        })
        if (existingItem) {
            existingItem.quantity += 1
            await existingItem.save()
            return res.status(200).json(existingItem)
        }
        const newItem = new cart({
            userMail,
            productId,
            productType
        })

        await newItem.save()
        res.status(200).json(newItem)
    } catch (error) {
        res.status(500).json(error)
    }

}

exports.getCartController = async(req, res) => {
    console.log("inside get cart controller");

    const userMail = req.payload
    try {
        const cartItems = await cart.find({ userMail }).populate("productId")
        res.status(200).json(cartItems)


    } catch (error) {
        res.status(500).json(error)
    }
}

exports.updateCartQuantityController = async(req, res) => {
    console.log("inside update cart quantity controller");

    const userMail = req.payload
    const { cartId, action } = req.body
    try {
        const cartItem = await cart.findOne({ _id: cartId, userMail })
        if (!cartItem) {
            res.status(404).json("item not found")
        }
        if (action === "increment") {
            cartItem.quantity += 1
        }
        if (action === "decrement") {
            cartItem.quantity -= 1
            if (cartItem.quantity <= 0) {
                await cart.findByIdAndDelete(cartId)
                return res.status(200).json("item removded from cart")
            }
        }
        await cartItem.save()
        res.status(200).json(cartItem)
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.addCropController = async(req, res) => {
    console.log("inside add crop controller");

    const { productName, category, price, unit, description, boughtBy } = req.body

    var uploadImage = ""
    if (req.file) {
        uploadImage = req.file.filename;
    }
    const userMail = req.payload
    console.log(productName, category, price, unit, description, boughtBy, uploadImage, userMail);
    try {
        const newProduct = new crops({
            productName,
            category,
            price,
            unit,
            description,
            boughtBy: "",
            uploadImage,
            userMail
        })
        await newProduct.save()
        res.status(200).json(newProduct)
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.addTipsController = async(req, res) => {
    console.log("inside add tips controller");

    const { title, description, imageUrl } = req.body
    try {
        const newTip = new tips({
            title,
            description,
            imageUrl
        })
        await newTip.save()
        res.status(200).json(newTip)
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.deleteProductController = async(req, res) => {
    console.log("inside delete Product Controller");

    const { id, type } = req.params

    try {
        let deletedProduct

        if (type === "crop") {
            deletedProduct = await crops.findByIdAndDelete(id)
        } else if (type === "tool") {
            deletedProduct = await tools.findByIdAndDelete(id)
        } else {
            return res.status(400).json("invalid Product Type")
        }
        if (!deletedProduct) {
            return res.status(404).json("product not found")
        }
        await cart.deleteMany({ productId: id });
        res.status(200).json(deletedProduct)
    } catch (error) {
        res.status(500).json(error)
    }
}


exports.deleteTipController = async(req, res) => {
    console.log("inside delete Tip Controller");
    const { id } = req.params
    try {
        let deletedTip
        deletedTip = await tips.findByIdAndDelete(id)
        if (!deletedTip) {
            return res.status(404).json("Tip not found")
        }
        res.status(200).json(deletedTip)
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.AddNewsController = async(req, res) => {
    console.log("inside add news controller")

    const { headline, description } = req.body
    try {
        const newNews = new news({
            headline,
            description
        })
        await newNews.save()
        res.status(200).json(newNews)
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.deleteNewsController = async(req, res) => {
    console.log("inside delete News Controller");
    const { id } = req.params
    try {
        let deletedNews
        deletedNews = await news.findByIdAndDelete(id)
        if (!deletedNews) {
            return res.status(404).json("News not found")
        }
        res.status(200).json(deletedNews)
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.AddVedioController = async(req, res) => {
    console.log("inside vedio controller")
    const { title, vedioUrl, description } = req.body

    try {
        const newVedio = new vedios({
            title,
            vedioUrl,
            description
        })
        await newVedio.save()
        res.status(200).json(newVedio)
    } catch (error) {
        res.status(500).json(error)
    }

}

exports.getAllVediosController = async(req, res) => {
    console.log("inside get all vedios controller")
    try {
        const allVedios = await vedios.find()
        res.status(200).json(allVedios)
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.deleteVedioController = async(req, res) => {
    console.log("inside delete vedio controller")
    const { id } = req.params
    try {
        const deletedVedio = await vedios.findByIdAndDelete(id)
        if (!deletedVedio) {
            return res.status(404).json("vedio not found")
        }
        res.status(200).json(deletedVedio)
    } catch (error) {
        res.status(500).json(error)
    }
}

//make payment
exports.makePaymentController = async(req, res) => {
    console.log("inside make payment controller");

    const userMail = req.payload;

    try {

        const cartItems = await cart.find({ userMail }).populate("productId");

        if (cartItems.length === 0) {
            return res.status(400).json("Cart is empty");
        }


        const line_items = cartItems
            .filter(item => item.productId)
            .map(item => ({
                price_data: {
                    currency: "inr",
                    product_data: {
                        name: item.productId.productName,
                        description: item.productId.description,
                    },
                    unit_amount: item.productId.price * 100, // Stripe uses paise
                },
                quantity: item.quantity,
            }));


        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            line_items,
            mode: "payment",
            success_url: "http://localhost:5173/paymentsuccess",
            cancel_url: "http://localhost:5173/paymenterror",
            metadata: {
                userMail,
            },
        });


        res.status(200).json({ url: session.url });

    } catch (error) {
        console.error("STRIPE ERROR:", error);
        res.status(500).json(error);
    }
};

exports.clearCartController = async(req, res) => {
    const userMail = req.payload;

    try {
        await cart.deleteMany({ userMail });
        res.status(200).json("Cart cleared successfully");
    } catch (error) {
        res.status(500).json(error);
    }
};