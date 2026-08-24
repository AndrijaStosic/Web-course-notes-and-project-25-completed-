// requiramo sve


const express = require("express")

const app = express()

const mongoose = require('mongoose');

const Product =  require("./models/product")

const methodOverride = require("method-override")
//databazu povezujemo
mongoose.connect('mongodb://127.0.0.1:27017/farma')
  .then(function() {
    console.log("radi");
  })
  .catch(function(err) {
    console.log("ne radi", err);
  

});

const path = require("path")

app.set('views',path.join(__dirname,'views'))
app.set("view engine" , "ejs")
app.use(express.urlencoded({extended:true}))
app.use(methodOverride("_method"))


//znaci kad smo na ruti products
// on prvo uzme preko mongoa sve podatke preko Product.find({})
// pa posle printa te podatke u konzolu i renderuje ejs file 
// ali renderuje i {products} jer je to zapravo lista dokumenta iz monga ono sto 
// treba da se prikaze


app.get("/products", function (req, res) {
  Product.find({}) //uzimamo svaki dokument iz databaze
  .then(function(products){ //posle toga stavljamo ih u parametar products
  res.render("products/stranica", {products: products}) //renderujemo odgovarajucu
  //html stranicu i prebacujemo products
  //odnosno sve dokumente da mozemo da radimo sa njima u html-u
})
  .catch(function(err){
  console.log(err)
  res.send("Greska")
})
});



//znaci prvo kad dodjemo u taj url da nam se rendera html stranica
//u toj stranici bice input i forma da bi mogli da uabcujemo podatke
app.get("/products/new",function(req,res){
res.render("products/new")
})


//sad pravimo post formu da bi mogli da uzmemo podatke sa onog urla product/new


app.post("/products",function(req,res){

const novProdukt = new Product(req.body) //ovako pravimo nov dokument i ubacujemo ga 
// u db
//samo sto moramo da to save-amo
novProdukt.save()
.then(function(produkt){

console.log(produkt)
res.redirect("/products/"+ novProdukt._id) // ovo redirect je da se vrati na neku stranicu
//u ovom slucaju na ono gde pise ime produkta i cena 
})
})


// sad krecemo da updateamo
// updateamo tako sto ukucamo /products/:id/edit
// znaci treba req.params

app.get("/products/:id/edit", function(req, res){
    const { id } = req.params;
    Product.findById(id)
        .then(function(dokument_za_edit){
            res.render("products/edit", { produkt: dokument_za_edit });
        })
        .catch(function(err){
            console.log(err);
        });
});


//idemo da uzmemo podatke
app.put("/products/:id",function(req,res){

const { id } = req.params  //imamo url /products/87715757
//i program ce da uzme req params id znaci ove brojke


//pa onda koristimo mongo funkciju da prvo nadjemo dokument preko id-a
//pa onda da ga updateamo
//prvo u parametre ubacujemo id a u drugi parametar req.params odnosno podatke
//koje smo uzeli preko put-a
Product.findByIdAndUpdate(id, req.body, {runValidators: true, returnDocument: 'after'})
.then(function(produkt){
  res.redirect("/products/"+produkt._id)
})
.catch(function(err){
  console.log(err)
  res.send("Greska pri izmeni")
})

})





app.get("/products/:id",function(req,res){

const {id} = req.params  //6a82c2c3f0f5b6db15858ee2

const produkt = Product.findById(id) //trazimo taj dokument koji ima taj id
.then(function(produkt){ 

res.render("products/show", {produkt:produkt}) // renderujemo html stranicu i 
// exportamo produkt odnosno taj dokumentd
})


})


app.listen(3000,function(){

console.log("Pocinjemo")

})






