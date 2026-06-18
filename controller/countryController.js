const Country = require("../models/Country")
const dotenv = require("dotenv")
dotenv.config()
const cloudinary = require("cloudinary").v2


cloudinary.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET
})

exports.addcountry = async (req,res)=>{
try{

  const result = await cloudinary.uploader.upload(
    req.file.path,
    {
        folder: "store"
    }
  )

 const country = await Country.create({
    country:req.body.country,
    capital:req.body.capital,
    population:req.body.population,
    continent:req.body.continent,
    currency:req.body.currency,
    flag:result.secure_url
 });

 res.status(201).json({
    message: "country added",
    country
 })

}catch(err){
res.status(500).json({
    message: err,
    
 })
}
}



exports.getall = async (req,res)=>{
    
    try{

        const countries = await Country.find()
        res.status(201).json({
    message: "details of countries",
    countries
 })

    }catch(err){
res.status(500).json({
    message: err,
    
 })
}
}

exports.getcountrybyid = async (req,res)=>{

    try{
        const country = await Country.findById(req.params.id)
        res.status(201).json({
            message: "details of country",
            country
        })

    }catch(err){
        res.status(500).json({
            message: err,
        })
    }
}

exports.updatecountry = async (req,res)=>{

    try{
        const country = await Country.findByIdAndUpdate(req.params.id, req.body, {new: true})
        res.status(201).json({
            message: "country updated",
            country
        })

    }catch(err){
        res.status(500).json({
            message: err,
        })
    }
}


exports.deletecountry = async (req,res)=>{

    try{
        const country = await Country.findByIdAndDelete(req.params.id)
        res.status(201).json({
            message: "country deleted",
            country
        })

    }catch(err){
        res.status(500).json({
            message: err,
        })
    }
}
