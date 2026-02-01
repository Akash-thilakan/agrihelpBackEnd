//7.loads dotenv
require("dotenv").config()

//1. import express
const express = require("express")

//5.Import Cors
const cors = require("cors")

//8. import router
const router = require("./router")

//11. import connection
require("./db/connection")

//2. create server
const agriHelpsever = express()

//6.tell server to use cors
agriHelpsever.use(cors())

//10. tell server to parse
agriHelpsever.use(express.json())

//9tell server to use router
agriHelpsever.use(router)

agriHelpsever.use("/imgUploads", express.static("./imgUploads"))



//3. Create Port
const PORT = 3000

//4.tell server to listen
agriHelpsever.listen(PORT, () => {
    console.log(`AGRIHELP Server Started Running successfullt at: ${PORT}`);

})

agriHelpsever.get("/", (req, res) => {
    res.status(200).send("AgriHElP server started running successfully and waiting for client request")
})