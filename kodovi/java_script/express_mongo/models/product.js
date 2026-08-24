// ovo je file koji sluzi samo da napravimo schemu
// i da napravimo model koji cemo da exportamo u druge filove da radimo sa modelom


const mongoose = require("mongoose")


const productSchema = new mongoose.Schema({

ime: {

type: String,
required: true


},

cena: {

 type: Number,
 required:true,
 min:0   


},

kategorija:{

type:String,
enum: ["Voce","Povrce"]

}


})


//pravimo model za farmu
const Product = mongoose.model("Product",productSchema) 


//stavljamo ga u module exports da bi ga posle exportali u druge filove
module.exports = Product





