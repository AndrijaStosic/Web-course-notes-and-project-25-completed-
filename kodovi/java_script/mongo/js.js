const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/filmovi')
  .then(function() {
    console.log("radi");
  })
  .catch(function(err) {
    console.log("ne radi", err);
  });


const schemaZAfilm = new mongoose.Schema({

ime:String,
godina:Number,
ocena:Number,

})



schemaZAfilm.methods.promenicenu = function(koliko){
this.ocena += koliko
return this.save()
}

schemaZAfilm.statics.najbolji = function(){

return this.find({ocena: {$gte:8.8}})

}


const Film = mongoose.model("Film",schemaZAfilm)



Film.najbolji()
.then(function(film){
  console.log(film)
})




// Film.findOne({ime:"Inception"})
// .then(function(e){
//   console.log(e.opis())
// })


// Film.findOne({ime:"Gladiator"})
// .then(function(film){
//   return film.promenicenu(0.5)
// })
// .catch(function(e){
//   console.log("nece da promeni ocenu")
// })


// const Spiderman = new Film({ime: "Spuderman Into the Spiderverse", godina: 2018, ocena:10})

// const BrendNJUdej = new Film({ime:"Spuder",godina:2026,ocena:9})



// Film.insertMany([
//   { ime: "The Dark Knight", godina: 2008, ocena: 9.0 },
//   { ime: "Inception", godina: 2010, ocena: 8.8 },
//   { ime: "Interstellar", godina: 2014, ocena: 8.7 },
//   { ime: "Fight Club", godina: 1999, ocena: 8.8 },
//   { ime: "Pulp Fiction", godina: 1994, ocena: 8.9 },
//   { ime: "The Matrix", godina: 1999, ocena: 8.7 },
//   { ime: "Gladiator", godina: 2000, ocena: 8.5 },
//   { ime: "Oppenheimer", godina: 2023, ocena: 8.9 },
//   { ime: "Whiplash", godina: 2014, ocena: 8.5 },
//   { ime: "Spider-Man: Across the Spider-Verse", godina: 2023, ocena: 10 }
// ])
    
//   .then(function(n){
//     console.log("Radi")
//     console.log(n)
//   })


// const filmici = Film.find({godina:1999})
// .then(function(data){
//   console.log(data)
// })

// console.log(filmici)


