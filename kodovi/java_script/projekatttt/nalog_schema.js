const mongoose = require("mongoose")

const schemaNalog = new mongoose.Schema({

korisnicko_ime:{
required: true,
type:String,
max:20,
min:3
},

sifra:{
required: true,
type:String,
max:20,
min:3
}

})

const Acc = mongoose.model("Acc",schemaNalog)

module.exports = Acc
