const users = require("../model/userModel")
const jwt = require("jsonwebtoken")
exports.registerController = async(req, res) => {
    console.log(" Inside Register Controller");
    const { username, role, email, password } = req.body
    console.log(username, role, email, password);
    //logic
    try {
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            res.status(404).json("User Already Exists Please Login")
        } else {
            const newUser = new users({
                username: username,
                role, //if key and value is same no need for key value pair
                email, //like this
                password
            })
            await newUser.save()
            res.status(200).json(newUser)
        }
    } catch (error) {
        res.status(500).json(error)
    }
}
exports.loginController = async(req, res) => {
    console.log("inside login controller");
    const { password, email } = req.body
    console.log(password, email);
    try {
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            if (existingUser.password == password) {


                const token = jwt.sign({ userMail: existingUser.email, role: existingUser.role }, process.env.JWTSecretKey)
                res.status(200).json({ existingUser, token })
            } else {
                res.status(401).json(`invalid credentials`)
            }
        } else {
            res.status(404).json(`user not found ...please register!`)
        }
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.getAllUsersController = async(req, res) => {
    console.log("inside get all users controller");
    try {
        const AllUsers = await users.find({ role: { $eq: "user" } })
        res.status(200).json(AllUsers)
    } catch (error) {
        res.status(500).json(error)
    }

}

exports.deleteUserController = async(req, res) => {
    console.log("inside delete user controller")
    const { id } = req.params
    try {
        let deletedUser
        deletedUser = await users.findByIdAndDelete(id)
        if (!deletedUser) {
            return res.status(404).json("no User Found")
        }
        res.status(200).json(deletedUser)
    } catch (error) {
        res.status(error)
    }
}

exports.getAllFarmersController = async(req, res) => {
    console.log("inside get all farmers controller");
    try {
        const AllUsers = await users.find({ role: { $eq: "farmer" } })
        res.status(200).json(AllUsers)
    } catch (error) {
        res.status(500).json(error)
    }

}

exports.deleteFarmerController = async(req, res) => {
    console.log("inside delete farmer controller")
    const { id } = req.params
    try {
        let deletedUser
        deletedUser = await users.findByIdAndDelete(id)
        if (!deletedUser) {
            return res.status(404).json("no Farmer Found")
        }
        res.status(200).json(deletedUser)
    } catch (error) {
        res.status(error)
    }
}