const jwt = require("jsonwebtoken")
const adminJwtMiddleWare = (req, res, next) => {
    console.log("inside admin jwt middlware");
    const token = req.headers.authorization.split(" ")[1]
    console.log(token);

    try {
        const jwtResponse = jwt.verify(token, process.env.JWTSecretKey)
        console.log(jwtResponse);
        req.payload = jwtResponse.userMail
        req.role = jwtResponse.role
        if (jwtResponse.role == "admin") {
            next()
        } else {
            res.status(401).json("Unauthorized user")
        }
    } catch (err) {
        res.status(401).json("invalid token", err)
    }


}
module.exports = adminJwtMiddleWare