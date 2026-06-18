const mongoose = require('mongoose')

const countrySchema = new mongoose.Schema({
    country:{
        type:String
    },
    capital:{
        type:String
    },
    population:{
        type:Number
    },
    continent:{
        type:String
    },
    currency:{
        type:String
    },
    flag:{
        type:String
    }
})

module.exports = mongoose.model("country",countrySchema)