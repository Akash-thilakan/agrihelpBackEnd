const express = require("express")
const { registerController, loginController, getAllUsersController, deleteUserController, getAllFarmersController } = require("./Controller/userController")
const { getAllCropsController, getAcropController, addProductController, getNewsController, getAllTipsController, getAToolController, AddToCartController, getCartController, updateCartQuantityController, addCropController, addTipsController, deleteProductController, deleteTipController, AddNewsController, deleteNewsController, AddVedioController, getAllVediosController, deleteVedioController, makePaymentController, clearCartController } = require("./Controller/cropController")
const jwtMiddleware = require("./MiddleWares/jwtMiddleware")
const multerConfig = require("./MiddleWares/imgMulterMiddleWare")
const adminJwtMiddleWare = require("./MiddleWares/adminJwtMiddleWare")

const router = express.Router()


router.post("/register", registerController)

router.post("/login", loginController)

router.get("/crops", getAllCropsController)

router.get("/userviewcrop/:id", jwtMiddleware, getAcropController)
router.get("/userviewtool/:id", jwtMiddleware, getAToolController)

router.post("/addproduct", jwtMiddleware, multerConfig.single("uploadImage"), addProductController)

router.get("/news", getNewsController)

router.get("/tips", getAllTipsController)

router.post("/addtocart", jwtMiddleware, AddToCartController)

router.get("/getcart", jwtMiddleware, getCartController)

router.put("/updatecart", jwtMiddleware, updateCartQuantityController)

router.get("/farmerviewcrop/:id", jwtMiddleware, getAcropController)
router.get("/farmerviewtool/:id", jwtMiddleware, getAToolController)


router.post("/addcrop", jwtMiddleware, multerConfig.single("uploadImage"), addCropController)

router.post("/addtip", addTipsController)

router.delete("/deleteproduct/:type/:id", adminJwtMiddleWare, deleteProductController)

router.delete("/deletetip/:id", adminJwtMiddleWare, deleteTipController)

router.get("/allusers", adminJwtMiddleWare, getAllUsersController)

router.delete("/deleteuser/:id", adminJwtMiddleWare, deleteUserController)

router.get("/allfarmers", adminJwtMiddleWare, getAllFarmersController)

router.delete("/deletefarmer/:id", adminJwtMiddleWare, deleteUserController)

router.post("/addnews", adminJwtMiddleWare, AddNewsController)

router.delete("/deletenews/:id", adminJwtMiddleWare, deleteNewsController)

router.post("/addvedio", adminJwtMiddleWare, AddVedioController)

router.get("/allvedios", getAllVediosController)

router.delete("/deletevedio/:id", adminJwtMiddleWare, deleteVedioController)

router.post("/makepayment", jwtMiddleware, makePaymentController);

router.delete("/clearcart", jwtMiddleware, clearCartController);

module.exports = router