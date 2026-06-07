let input = document.querySelector("#stavka")
let dugme = document.querySelector("#dodaj")
let lista_elemenata = document.querySelector("#lista")

dugme.addEventListener('click',function(){
    
let stavka = input.value
console.log(stavka)

if(stavka.trim() == ""){
   
}
else{
let stavka_liste = document.createElement("li")
let dugme_za_brisanje = document.createElement("button")
stavka_liste.innerHTML = stavka

lista_elemenata.appendChild(stavka_liste)
lista_elemenata.appendChild(dugme_za_brisanje)

dugme_za_brisanje.addEventListener('click',function(){

stavka_liste.remove()
dugme_za_brisanje.remove()

})
}



})



