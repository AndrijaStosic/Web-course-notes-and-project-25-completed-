// function naDrugi(x){

// return x*x

// }



// ovo je call stack kao neki


// function dal_jePrav(a,b,c){

// if(naDrugi(a)+ naDrugi(b) === naDrugi(c)){
//     return true
// }
// else{
//     return false
// }

// }

// console.log(dal_jePrav(3,4,5))



// console.log("Pozz prvi print")
// setTimeout(function(){
//     console.log("Ja cu posle 3 sec da se printam")
// },3000)

// console.log("ja sam drugi print")



// setTimeout(function () {

//     document.body.style.backgroundColor = "Orange";

//     setTimeout(function () {

//         document.body.style.backgroundColor = "Red";

//     }, 1000)

// }, 1000)




// function primi(url, uspeh, neuspeh) {

//     let vreme_cekanja = Math.floor(Math.random() * 4500) + 500;

//     setTimeout(function () {

//         if (vreme_cekanja <= 4000) {

//             uspeh("Bravooo uspesno")

//         }

//         else {
//             neuspeh("Ne be jao be")
//         }

//     }, vreme_cekanja)

// }

// primi("webwebweb.com", function () { console.log("Brao brapoo") },
//     function () {
//         console.log("pu be bobi be")
//     })



// function primi(url) {

//     return new Promise(function (resolve, reject) {

//         let vreme_cekanja = Math.floor(Math.random() * 4500) + 500;

//         setTimeout(function () {

//             if (vreme_cekanja < 4000) {
//                 resolve("Sve je good")
//             }
//             else {
//                 reject("Nije good")
//             }

//         }, vreme_cekanja)

//     })

// }


// let zahtev = primi("randomurl.com")

// zahtev.then(function () {

//     console.log("Bravo uspelo je glupane")


// })
// zahtev.catch(function () {

//     console.log("Neeee be jao be")

// })



// async function funkcija_be() {
//     return "kdsjfjsfjsifj"

// }

// funkcija_be().then(function(data){
//     console.log("Eve ti "+data)
// })





// function cekajporuku(vreme) {

//     return new Promise(function (resolve) {
//         setTimeout(function () {
//             resolve("Stigla poruka")
//         },vreme)

//     })

// }

// async function cekajPoruku() {
// console.log("pocetak")
// let poruka_koja_se_ceka = await cekajporuku(2000);
// console.log(poruka_koja_se_ceka)
// console.log("Kraj be")

// }
// cekajPoruku()


// let jsonTekst = '{"cena":14500,"boja":"plava"}';

// let podatakJSON = JSON.parse(jsonTekst)
// console.log(podatakJSON.cena)




// let request = new XMLHttpRequest();

// request.onload = function(){

// console.log("Bravo uspelo je");
// console.log(JSON.parse(this.responseText));


// }

// request.onerror = function(){

// console.log("error nije se ucitao api");
// console.log(this);

// }


// request.open("GET","https://swapi.info/api/");
// request.send();



// fetch("https://swapi.info/api/films")
//     .then(function (res) {
//         console.log("Radi be brao", res)
//         return res.json()
//     })
//     .then(function (data) {
//         console.log(data[4].title)
//     })
//     .catch(function (error) {
//         console.log("Error be jaoo", e)
//     })






// fetch("https://catfact.ninja/fact")
// .then(function(e){
//     return e.json()
// })
// .then(function(data){
//     console.log(data.fact)
// })
// .catch(function(data){
//     console.log("Nece da radi data")
// })
 


// axios.get("https://catfact.ninja/fact")
// .then(function(e){
//     console.log(e)
// })
// .catch(function(){
//     console.log("E nece")
// })





// String.prototype.vikni = function(){
//     console.log(this.toUpperCase())
// }

// let str = "leiii"

// console.log(str.vikni())




// class Boja{
// constructor(r,g,b){
// this.r = r
// this.g = g
// this.b = b
// }

// rgb(){

// return `rgb(${this.r},${this.g},${this.b})`

// }

// }

// let custom_boja = new Boja(67,255,134)



// console.log(custom_boja)
// console.log(custom_boja.rgb())



// class Pet{
// constructor(ime){

// this.ime = ime

// }

// jedi(){
  
// return `${this.ime} si rucka`

// }

// }



// class MaCka extends Pet{

// mjau(){
//     return "MJAUU"
// }

// }



// class Dogo extends Pet{

// laj(){
//     return "AVVVVV"
// }

// }

// let psic = new Dogo("Rex")
// console.log(psic.jedi())




















































