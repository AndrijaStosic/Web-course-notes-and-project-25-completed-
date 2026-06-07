let naslov_tekst = document.querySelector("#naslov-stranice");
naslov_tekst.innerHTML = "Training";

let statistike = document.querySelectorAll(".vezba");
for(let i of statistike){
    i.innerHTML = "Brao";
}

naslov_tekst.innerHTML += ' dodajemoo';
naslov_tekst.style.fontSize = "100px";
naslov_tekst.style.border = "5px solid blue";

let slika = document.createElement("img");
document.body.appendChild(slika);

let tekstic = document.createElement("h1");
tekstic.innerHTML = "uuuuu ovaj tekst si je preko JS ubacen";
document.body.appendChild(tekstic);

let tekstic2 = document.createElement("h2");
tekstic2.innerHTML = "Leiiiii braticuu";

let naslov_str = document.querySelector("#naslov-stranice");
naslov_str.insertAdjacentElement("afterend", tekstic2);

let elemenat_za_remove = document.querySelector(".vezba");
if(elemenat_za_remove) {
    elemenat_za_remove.remove();
}

let dugme = document.querySelector("#klikni_be");
dugme.onclick = function(){
    console.log("brao kliknuo si me");
}

dugme.onmouseenter = function(){
    console.log("LEIIII be ne me pipaj be"); 
}

let drugo_dugme = document.querySelector("#dugme2");
drugo_dugme.addEventListener("click", function(){
    alert("Kliknu ga brao");
});

function pravi_boju(){
    let r = Math.floor(Math.random() * 255) + 1;
    let g = Math.floor(Math.random() * 255) + 1;
    let b = Math.floor(Math.random() * 255) + 1;
    return `rgb(${r},${g},${b})`;
}

let menjanje = document.querySelector("#magija");
menjanje.addEventListener("click", function(){
    document.body.style.backgroundColor = pravi_boju();
});



let tekstici = document.querySelectorAll(".klikmi")
let dugmeta = document.querySelectorAll(".bojudamenjas"); 

for(let dugme of dugmeta){
    dugme.addEventListener("click",menjaj)
}
for(let tekst of tekstici){
    tekst.addEventListener("click",menjaj)
}




 
// for(let dugme of dugmeta){
//     dugme.addEventListener('click', function(){
//         console.log("Kliknuo si");
//         dugme.style.backgroundColor = pravi_boju();
//     });
// }



function menjaj(){
    this.style.backgroundColor = pravi_boju()
    this.style.color = pravi_boju()
    
}

let input_type_text = document.querySelector("#gmasi")


let rec = ""

input_type_text.addEventListener("keydown",function(a){
    let slovo = a.key
    if(slovo == "Enter"){
    console.log(rec)
    rec = ""
    }
    rec+=slovo
})
    
let forma = document.querySelector("#selterNEKI")
let sadrzaj = document.querySelector("#sadrzajj")

forma.addEventListener("submit",function(e){
e.preventDefault();
console.log(sadrzaj.value)

})


let forma_zaMace = document.querySelector("#mackeFORM")
let input_zaMace = document.querySelector("#input_macka")
let lista_macaka = document.querySelector("#lista_macaka")

forma_zaMace.addEventListener("submit",function(e){

let ime_mace = input_zaMace.value
let li = document.createElement("li")
li.textContent = ime_mace
e.preventDefault()
if(input_zaMace.value == ""){
    console.log("Ne moz be prazno glupane")
}
else{
lista_macaka.appendChild(li)
input_zaMace.value = ""

}

})

lista_macaka.addEventListener("click",function(elemenat){

elemenat.target.remove()


})









