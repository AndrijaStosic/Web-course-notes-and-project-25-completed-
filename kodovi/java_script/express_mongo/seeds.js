// requiramo sve




const Product =  require("./models/product")  //ovo je taj products sto exportamo u filove
const mongoose = require('mongoose');


//db povezujemo 
//db se zove farma
mongoose.connect('mongodb://127.0.0.1:27017/farma')
  .then(function() {
    console.log("radi");
  })
  .catch(function(err) {
    console.log("ne radi", err);
  

});

//pravimo nov dokument za model Product
//zove se grejp

const grejp = new Product({

ime: "GrapeFruit",
cena:1.0,
kategorija:"Voce"
})


//savemo ga
// koristimo then i catch jer je async ovo .save
grejp.save()
.then(function(grejp){

console.log("Savan grejp")
console.log(grejp)

})
.catch(function(e){

console.log("Nece da sacuva")
console.log(e)

})

// imamo listu voca i povrca za ubacivanje
const lista_voca_povrca = [
  {
    ime: "Kupus",
    cena: 4.00,
    kategorija: "Povrce"
  },
  {
    ime: "Jabuka",
    cena: 1.50,
    kategorija: "Voce"
  },
  {
    ime: "Bananas",
    cena: 2.00,
    kategorija: "Voce"
  },
  {
    ime: "Paradajz",
    cena: 3.20,
    kategorija: "Povrce"
  },
  {
    ime: "Krompir",
    cena: 1.20,
    kategorija: "Povrce"
  },
  {
    ime: "Šargarepa",
    cena: 1.80,
    kategorija: "Povrce"
  },
];


// ubacujemo tu listu
Product.insertMany(lista_voca_povrca)
.then(function(a){
    console.log(a) 
})





