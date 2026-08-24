const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/shopapp')
  .then(function() {
    console.log("radi");
  })
  .catch(function(err) {
    console.log("ne radi", err);
  });

const covekSchema = new mongoose.Schema({

ime:String,
prezime:String


})

covekSchema.virtual("PunoIme").get(function(){

return this.ime + "" + this.prezime


})

const Covek = mongoose.model("Covek",covekSchema)



