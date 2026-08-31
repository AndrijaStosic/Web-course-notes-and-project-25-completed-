const express = require("express")

const app = express()

const mongoose = require('mongoose');


const methodOverride = require("method-override")



const Post = require("./post_schema")
const Acc = require("./nalog_schema")

mongoose.connect('mongodb://127.0.0.1:27017/redditproject')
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
app.use(express.static(path.join(__dirname,"public")))


app.get("/",function(req,res){

res.render("login_register")

})

app.get("/login",function(req,res){
res.render("login.ejs")
})

app.get("/register",function(req,res){
res.render("register.ejs")
})


app.post("/login",function(req,res){
console.log(req.body)

const informacijeAcc = req.body

const ime = informacijeAcc.korisnicko_ime
const sifra = informacijeAcc.sifra

Acc.findOne({korisnicko_ime:ime,sifra:sifra})
.then(function(nalog){

  if(!nalog){
    return res.render("login",{greska:"Nije dobra sifra il ime"})
  }

  console.log("Ulogovao si se majstore")
  res.redirect("/postovi")

})
.catch(function(err){
  console.log(err)
  res.render("login",{greska:"Doslo je do greske"})
})


})




app.post("/register",function(req,res){

console.log(req.body)

const podaci = req.body

const Nalog_nov = new Acc(podaci)

Nalog_nov.save()
.then(function(acc){
    console.log("saveovan acc")
    console.log(acc)
})
.catch(function(err){
    console.log("Nije se sacuvao acc")
    console.log(err)
})


res.render("login_register")
})



app.get("/postovi",function(req,res){

Post.find({})
.then(function(postovi){

res.render("postovi.ejs",{postovi})
})

})



app.get("/postovi/new",function(req,res){
res.render("upload.ejs")
})



app.post("/postovi/new",function(req,res){


console.log(req.body.naslov)


const nov_post = new Post({

naslov: req.body.naslov,
sadrzaj:req.body.sadrzaj,
likes:0,
disslikes:0
})

nov_post.save()
.then(function(postic){
console.log("postic saved")
console.log(postic)
res.redirect("/postovi")
})
.catch(function(err){
  console.log(err)
  console.log("nece postic save")
})



})




app.listen(3000,function(){

console.log("Pocinjemo")

})
