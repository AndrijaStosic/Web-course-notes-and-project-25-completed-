let kreiraj = document.querySelector("#kreni")
let text_pass = document.querySelector("#password")


let lista = []
for (let i = 65; i <= 90; i++) {
    lista.push(String.fromCharCode(i));
}
for (let i = 97; i <= 122; i++) {
    lista.push(String.fromCharCode(i));
}


kreiraj.addEventListener("click",function(){

let pass = ""


for(let i = 0; i<=11; i++){

let random_broj = Math.floor(Math.random() * lista.length)

let slovce = lista[random_broj]

pass+=slovce;

}

text_pass.innerHTML = pass

})





