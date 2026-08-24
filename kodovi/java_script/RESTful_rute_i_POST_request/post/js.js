const express = require("express")
const app = express()
const  path = require("path")
const methodOverride = require("method-override")



app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(methodOverride("_method"))
app.set("views",path.join(__dirname,"views"))
app.set("view engine","ejs")


let comments = [     //ovo su komentari odnosno neka baza al to jos nisam radio
    {
        id: 1,
        username: 'Todd',
        comment: 'lol that is so funny!'
    },
    {
        id: 2,
        username: 'Skyler',
        comment: 'I like to go birdwatching with my dog'
    },
    {
        id: 3,
        username: 'Sk8erBoi',
        comment: 'Plz delete your account, Todd'
    },
    {
        id: 4,
        username: 'onlysayswoof',
        comment: 'woof woof woof'
    }
]

app.get("/newcomments",function(req,res){ // ovo je samo da odem na taj url 
    //i onda renderujem html stranicu gde imamo input forme
    res.render("newcoments.ejs")
})

app.get("/comments",function(req,res){

res.render("html.ejs",{comments}) 
//ovo je kad udjem na ovaj url da mi
//se ispisu komentari

//a ovde ce i kasnije da se dodaju novi 
})


app.post("/newcomments",function(req,res){

console.log(req.body)
const {username,comment} = req.body // ovo je lista svega sto sam pisao u onoj formi
//ovo username i comment su zapravo id od forme odnosno texarea
comments.push({username,comment}) //ovo dodajemo u listu te komentare
res.redirect("/comments") // e sad ovo redirect je kad zapravo kliknemo na ono
//dugme iz forme da nas ne odvede negde druge nego da na redirectuje na /comments
//url gde su svi komentari 
})

app.get("/comments/:id",function(req,res){

const {id} = req.params
let komentar = comments[id].comment 

res.render("show.ejs",{komentar,id})
})


//ovde menjamo komentar gledaj

app.patch("/comments/:id",function(req,res){

let {id} = req.params
let komentar_koji_menjamo;

for(let i= 0; i< comments.length; i++){

if(comments[i].id == id){
    komentar_koji_menjamo = comments[i]
}
}

let string_iz_inputa = req.body.tekst

komentar_koji_menjamo.comment = string_iz_inputa

res.redirect("/comments")

})


//idemo sad brisanje 

app.get("/delcomment/:id",function(req,res){
let {id} = req.params

res.render("del.ejs",{ id: id })

})

app.delete("/delcomment/:id",function(req,res){

let {id} = req.params 

for(let i = 0; i< comments.length; i++){

if(comments[i].id == id){
    comments.splice(i,1)
    break;
}

}
res.redirect("/comments")


})








app.listen(3000, function () {
    console.log("slusam be")
})




