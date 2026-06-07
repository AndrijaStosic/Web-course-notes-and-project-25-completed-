let polje = document.querySelector("#unosenje")
let dugme = document.querySelector("#dugme")

let kakav_guess = document.querySelector("#kakav_guess")
let koliko_guessa = document.querySelector("#guess_number")
let koji_pokusaji = document.querySelector("#guessed_numbers")

let random_broj = Math.floor(Math.random()*100)+1

let brojac = 0


let lista = []


dugme.addEventListener("click",function(){
brojac++


let guess = polje.value
lista.push(guess)


if(guess == random_broj){

kakav_guess.innerHTML = "Bravo pogodio si"
koliko_guessa.innerHTML = "Number of guesses: "+ brojac
koji_pokusaji.innerHTML = "guesses: "+lista

}

else if(guess >= random_broj){

kakav_guess.innerHTML = "Broj je manji od tog tvog"
koliko_guessa.innerHTML = "Number of guesses: "+ brojac
koji_pokusaji.innerHTML = "guesses: "+lista

}

else if(guess <= random_broj){

kakav_guess.innerHTML = "Broj je veci od tog tvog"
koliko_guessa.innerHTML ="Number of guesses: "+ brojac
koji_pokusaji.innerHTML = "guesses: "+lista

}



})








