const express = require("express")

const app = express()

const path = require("path")

const redditData = require("./data.json")



app.use(express.static(path.join(__dirname, "/public")))
app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "/views"))


app.listen(3000, function () {
    console.log("slusam be")
})

app.get("/broj",function (req, res, next) {
    const broj = Math.floor(Math.random() * 100) + 1
    res.render("home.ejs", { brojce: broj})
})

app.get("/cats",function(req,res){
    const ljudi = ["Matija","Viktor","Stoshke","Mare"]
    res.render("for.ejs",{"ljudi":ljudi})
})


app.get("/r/:subbredit", function (req, res, next) {

    const { subbredit } = req.params
    console.log(redditData[subbredit])
    res.render("subbredit.ejs", { "podaci":redditData[subbredit]})
})










