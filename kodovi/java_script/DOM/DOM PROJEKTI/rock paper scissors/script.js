let dugme_kamen = document.querySelector("#rock")
let dugme_papir = document.querySelector("#papper")

let dugme_makaze = document.querySelector("#scissors")
let comp_scor = document.querySelector("#computer_score")


let you_scor = document.querySelector("#your_score")
let brojac_comp = 0
let brojac_you = 0

let lista = ["kamen","papir","makaze"]




function kompjuterIzbor() {
    let random = Math.floor(Math.random() * 3)
    return lista[random]
}

function updateScore() {
    comp_scor.textContent = brojac_comp
    you_scor.textContent = brojac_you
}

dugme_kamen.addEventListener("click", function () {
    let kompjuter = kompjuterIzbor()
    if (kompjuter == "kamen") {
        console.log("nerešeno")
        console.log("izabrao si kamen "+" a komp je izabrao "+ kompjuter)
    } 
    else if (kompjuter == "makaze") {
        brojac_you++
        console.log("pobedio si")
        console.log("izabrao si kamen "+" a komp je izabrao "+ kompjuter)
    } 
    else {
        brojac_comp++
        console.log("izgubio si")
        console.log("izabrao si kamen "+" a komp je izabrao "+ kompjuter)
    }

    updateScore()
})





dugme_papir.addEventListener("click", function () {
    let kompjuter = kompjuterIzbor()
    if (kompjuter == "papir") {
        console.log("nerešeno")
        console.log("izabrao si papir "+" a komp je izabrao "+ kompjuter)
    } 
    else if (kompjuter == "makaze") {
        brojac_comp++
        console.log("izgubio si")
        console.log("izabrao si papir "+" a komp je izabrao "+ kompjuter)} 
    else {
        brojac_you++
        console.log("pobedio si")
        console.log("izabrao si papir "+" a komp je izabrao "+ kompjuter)
    }
    updateScore()


})

dugme_makaze.addEventListener("click", function () {
let kompjuter = kompjuterIzbor()
if (kompjuter == "makaze") {
        console.log("nerešeno")
        console.log("izabrao si makaze "+" a komp je izabrao "+ kompjuter)
    } 
else if (kompjuter == "kamen"){
        brojac_comp++
        console.log("izgubio si")
    console.log("izabrao si makaze "+" a komp je izabrao "+ kompjuter)} 
else {
        brojac_you++
        console.log("pobedio si")
    console.log("izabrao si makaze "+" a komp je izabrao "+ kompjuter)}
    updateScore()
})