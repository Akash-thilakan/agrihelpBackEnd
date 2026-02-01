const multer = require('multer')
const path = require("path")

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadPath = path.join(__dirname, "../imgUploads")
        cb(null, uploadPath)
    },
    filename: (req, file, cb) => {
        cb(null, `Image - ${Date.now()} - ${file.originalname}`)
    }
})
const fileFilter = (req, file, cb) => {
    if (file.mimetype == 'image/jpg' || file.mimetype == 'image/jpeg' ||
        file.mimetype == 'image/png') {
        cb(null, true)
    } else {
        cb(null, false)
        return cb(new Error('Accept Only png,jpg and jpeg files'))
    }
}
const multerConfig = multer({
    storage,
    fileFilter
})

module.exports = multerConfig