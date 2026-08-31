const mongoose = require("mongoose")
const Acc = require("./nalog_schema")



mongoose.connect('mongodb://127.0.0.1:27017/redditproject')
  .then(function() {
    console.log("radi");
  })
  .catch(function(err) {
    console.log("ne radi", err);
  

});



const testNalog = new Acc({

korisnicko_ime:"Andrija",
sifra:"1234"


})


testNalog.save()
.then(function(nalog){

console.log("Nalog save")
console.log(testNalog)

})
.catch(function(err){
    console.log("Nece post")
    console.log(err)
})









