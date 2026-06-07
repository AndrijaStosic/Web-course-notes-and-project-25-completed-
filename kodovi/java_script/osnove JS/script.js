console.log("Desi brooooooskii idemo breeeeee")


// let broj = prompt("Daj neki broj")


// if(broj == 0){

// console.log("Nula je npc broj nemoj taj")

// }

// else if(broj % 2 == 0){

// console.log("Leii paran je")


// }

// else{

// console.log("Neparan je leiiiii svaka cast")

// }


// let dan = 4;

// switch(dan){

// case 1:
//     console.log("Pondeljak")
//     break
// case 2:
//     console.log("Utorak")

// case 3:
//     console.log("Sreda")
//     break
// case 4:
//     console.log("Cetvrtak")
//     break
// case 5:
//     console.log("Petak")
//     break

// default:
//     console.log("Veze nemam ")
// }



// let lista = ["Ponedeljak", "Utorak", "Sreda"]

// console.log(lista[1])
// console.log(lista.length)


// lista[3] = "Cetvrtak"
// console.log(lista)



// lista[0] = "Pon."

// console.log(lista)

// lista.push("leiii")
// lista.push("svaka cast", "idemoo")
// console.log(lista)

// let lista2 = ['Andrija', 'Luka', 'Gordana', 'Aleksandar','Random guy']
// lista2.pop()
// console.log(lista2)



// let lista3 = ['Andrija', 'Luka', 'Gordana', 'Aleksandar','Random guy']
// lista3.shift()
// console.log(lista3)



// let lista4 = ['Andrija', 'Luka', 'Gordana', 'Aleksandar','Random guy']
// lista4.unshift("Leiii")
// console.log(lista4)


// let lista67 = [14,5,36,1,73,123,52,52]



// lista67.push(67)
// lista67.unshift(67)

// console.log(lista67)




// let lista = [1,2,3]
// let lista2 = [4,5,6]


// let nova_lista = lista.concat(lista2)  

// console.log(nova_lista)


// let lista3 = [67,89,36,452,234]
// let revrsdddd_lista = lista3.reverse()

// console.log(revrsdddd_lista)



// let lista4 = ["Plava", "Zuta", "Zelena", "Crvena", "Narandzasta"]

// console.log(lista4.slice(0,2))



// let lista5 = ["Plava", "Zuta", "Zelena", "Crvena", "Narandzasta"]

// lista5.splice(1,"da be")

// console.log(lista5)



// let listaa = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']; 



// listaa.splice(2,1);
// console.log(listaa)




// let dicttt = {

// kalorije: 850 , ime: "Andrija", prezime: "Stosic"

// }

// console.log(dicttt)


// let dnevnik = [
//   { kalorije: 850, ime: "Andrija", prezime: "Stosic" },
//   { kalorije: 900, ime: "Andrija", prezime: "Stosic" },
//   { kalorije: 1200, ime: "Andrija", prezime: "Stosic" }
// ];

// console.log(dnevnik[1].kalorije)







let imena = {ide_gas: "losa" , ide_gass: "Jos gora"}

console.log(imena)


console.log(imena.ide_gas)




imena.ide_gass = "najgora"

console.log(imena)




imena["idu_gasovi"] = "lei"

console.log(imena)






let dnevnik = [
  { kalorije: 850, ime: "Andrija", prezime: "Stosic" },
  { kalorije: 900, ime: "Andrija", prezime: "Stosic" },
  { kalorije: 1200, ime: "Andrija", prezime: "Stosic" }
];

console.log(dnevnik)

console.log(dnevnik[0].kalorije)



for(let i = 1; i<=10; i++){


console.log(i)

}

console.log("______________________________________________________________")

for(let j = 100; j>0; j-=10){

  console.log(j)

}

console.log("______________________________________________________________")

for(let i = 25; i>0; i-=5){
    console.log(i)
}



let zivotinjke = ["macka", "zeka", "kuce","ribice", "pticurina"]




for(let i = 0; i<zivotinjke.length; i++){

console.log(zivotinjke[i])


}

console.log("")


const people = ["Scooby", "Velma", "Daphne", "Shaggy", "Fred"]; //DONT TOUCH THIS LINE!


for(i = 0; i < people.length; i++){
    
console.log(people[i].toUpperCase())    
    
}



for (let i = 0; i<10; i++){
console.log(i)
  for(let j = 0; j<=3; j++){
    console.log( j)
  }
}

console.log("______________________________________________________________")

let brojbe = 0;

while(brojbe < 10){
console.log(brojbe)
brojbe++
}


// let random_broj = Math.floor(Math.random()*10)
// console.log("Pogodi random broj")

// prvi_pokusaj = prompt("Pogadjaj")

// while(prvi_pokusaj != random_broj){
//   prvi_pokusaj = prompt("Pogadjaj")

// }
// console.log("pogodi ga braooo")



function pevaj(){

console.log("Do")

console.log("Re")

console.log("Mi")

}

pevaj()



function pozdravi(covek){

console.log(`Zdravo, ${covek}`)

}
pozdravi("Stoshkeeee")


function rant(message){
    
    for(let i = 0; i<=2;i++ ){
        console.log(message.toUpperCase())
    }
    
}
rant("I hate beets")

function ide_gasssssss(stringic,broj_ripita){
prazno = ""
  for(let i = 1; i<=broj_ripita;i++){
    prazno += stringic
  }
console.log(prazno)
}
ide_gasssssss("hi",3)


function lastElement(lista){
    
    return lista[lista.length-1]
    
}

lastElement([3,5,7]) //7
lastElement([1]) //1
lastElement([]) //null

