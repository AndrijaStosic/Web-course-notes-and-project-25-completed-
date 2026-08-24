
// const math = require("./math.js")

// console.log(math.saberi(5,3))
// console.log(math.oduzmi(10,2))




// const sale = require("give-me-a-joke")
// const colors = require("colors")

// sale.getRandomDadJoke (function(joke) {
//     console.log(joke.rainbow);
// });



const express = require("express")


const app = express()



// app.use(function(req,res,next){

// console.log("nov request")
// res.send("<h1>Zdrao evo ga request u h1 obliku</h1>")
// next()
// })


app.get("/cats",function(req,res,next){
    res.send("Macke mjauu")
})


app.get("/r/:subreddit",function(req,res){
    const {subreddit} = req.params;
    res.send(`Subreddit ${subreddit}`)     
})


app.get("/search",function(req,res){
    const{q} = req.query;
    res.send(`<h1>Search results: ${q}</h1>`)
})


app.use(function(req,res,next){

    res.send("<h1>Teksti</h1>")

})


app.listen(3000,function(){

console.log("Krecem da slusam")

})






