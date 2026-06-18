const {addcountry,getall,getcountrybyid,updatecountry,deletecountry} = require("../controller/countryController")
const express = require("express")
const router = express.Router()
const multer = require("multer")
// const auth = require('../middleware/authMiddleware')

const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
       cb(null,"uploads/");
    },
    filename:(req,file,cb)=>{
        cb(null, Date.now() + "-"+ file.originalname)
    }
})

const upload = multer({ storage })

router.post("/add/country",upload.single("flag"),addcountry)

router.get("/get/country",getall)

router.get("/get/country/:id",getcountrybyid)

router.put("/update/country/:id",updatecountry)

router.delete("/delete/country/:id",deletecountry)

module.exports = router