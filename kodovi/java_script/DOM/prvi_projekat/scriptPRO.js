const kvizPodaci = [
    {
        pitanje: "Koji se HTML tag koristi za pravljenje neuređene liste (unordered list)?",
        opcije: ["ol", "ul", "list", "dl"],
        odgovor: "ul"
    },
    {
        pitanje: "Koji JS metod koristimo da uhvatimo PRVI element koji se poklapa sa CSS selektorom?",
        opcije: ["getElementById()", "querySelectorAll()", "querySelector()", "getElementsByClassName()"],
        odgovor: "querySelector()"
    },
    {
        pitanje: "Koja CSS funkcija se koristi za pravljenje pozadinskog preliva boja?",
        opcije: ["color-gradient()", "linear-gradient()", "background-gradient()", "mix-blend-mode()"],
        odgovor: "linear-gradient()"
    },
    {
        pitanje: "Kako se u JavaScript-u zove slušalac događaja koji čeka da korisnik klikne na nešto?",
        opcije: ["addEventListener()", "onClick()", "attachEvent()", "listenEvent()"],
        odgovor: "addEventListener()"
    },
    {
        pitanje: "Koji HTML tag se koristi za ubacivanje JavaScript fajla u stranicu?",
        opcije: ["j", "link", "href", "script"],
        odgovor: "script"
    },
    {
        pitanje: "Koji CSS property koristimo da promenimo boju teksta?",
        opcije: ["text-color", "font-color", "color", "background-color"],
        odgovor: "color"
    },
    {
        pitanje: "Koja država je bila domaćin Olimpijskih igara na kojima je izbio skandal sa maratonom 1904. godine?",
        opcije: ["Grčka", "SAD (Sent Luis)", "Francuska", "Velika Britanija"],
        odgovor: "SAD (Sent Luis)"
    },
    {
        pitanje: "Koji element u periodnom sistemu ima hemijski simbol 'O'?",
        opcije: ["Olovo", "Ozmijum", "Kiseonik", "Ugljenik"],
        odgovor: "Kiseonik"
    },
    {
        pitanje: "Kako se zove planinski venac koji deli Evropu i Aziju?",
        opcije: ["Alpi", "Ural", "Karpati", "Kavkazi"],
        odgovor: "Ural"
    },
    {
        pitanje: "Koji je glavni grad Italije?",
        opcije: ["Milano", "Napulj", "Rim", "Venecija"],
        odgovor: "Rim"
    },
    {
        pitanje: "Koji HTML tag koristimo za najveći i najvažniji naslov na stranici?",
        opcije: ["h6", "head", "heading", "h1"],
        odgovor: "h1"
    },
    {
        pitanje: "Koji metod u JS-u koristimo da dodamo novi HTML element unutar nekog drugog elementa?",
        opcije: ["appendChild()", "createElement()", "innerHTML", "push()"],
        odgovor: "appendChild()"
    },
    {
        pitanje: "Koja CSS skraćenica se koristi za raspoređivanje elemenata u fleksibilne redove ili kolone?",
        opcije: ["grid", "flexbox (display: flex)", "block", "inline-table"],
        odgovor: "flexbox (display: flex)"
    },
    {
        pitanje: "Koji je hemijski simbol za vodu?",
        opcije: ["CO2", "HO2", "H2O", "NaCl"],
        odgovor: "H2O"
    },
    {
        pitanje: "Koje godine je počeo Prvi svetski rat?",
        opcije: ["1912.", "1914.", "1918.", "1939."],
        odgovor: "1914."
    },
    {
        pitanje: "Koji kontinent je najhladniji na svetu?",
        opcije: ["Azija", "Evropa", "Severna Amerika", "Antarktik"],
        odgovor: "Antarktik"
    },
    {
        pitanje: "Koji JS property koristimo da promenimo tekst unutar nekog HTML elementa?",
        opcije: ["innerText (ili textContent)", "value", "setAttribute", "style"],
        odgovor: "innerText (ili textContent)"
    },
    {
        pitanje: "Koja CSS vrednost za 'margin' se koristi da se block element automatski centririra na sredinu ekrana?",
        opcije: ["center", "middle", "auto", "zero"],
        odgovor: "auto"
    },
    {
        pitanje: "Koje more zapljuskuje obale Grčke, Italije i Hrvatske?",
        opcije: ["Sredozemno more (Jadransko/Jonsko)", "Crno more", "Baltičko more", "Crveno more"],
        odgovor: "Sredozemno more (Jadransko/Jonsko)"
    },
    {
        pitanje: "Koji je najveći okean na svetu?",
        opcije: ["Atlantski okean", "Indijski okean", "Tihi okean (Pacifik)", "Severni ledeni okean"],
        odgovor: "Tihi okean (Pacifik)"
    }
];


let poeni = 0;
let max_poena = document.querySelector("#sumQ")
const ukupan_broj_pitanja = kvizPodaci.length;
let trenutni_indeks_pitanja = 0; 
let redni_broj_pitanja = 1; 

let naslov_pitanja = document.querySelector("#pitanje");
let dugmici = document.querySelectorAll(".border");
let html_broj_pitanja = document.querySelector("#currentQ");
let skor = document.querySelector("#scoreJS");

let lista_elementa = [max_poena,naslov_pitanja,dugmici,html_broj_pitanja,skor]

skor.innerHTML = poeni;
max_poena.innerHTML = ukupan_broj_pitanja


function osvezi_pitanje_na_ekranu() {
    trenutni_indeks_pitanja = Math.floor(Math.random() * ukupan_broj_pitanja);
    naslov_pitanja.innerHTML = kvizPodaci[trenutni_indeks_pitanja].pitanje;

    for (let i = 0; i < 4; i++) {
        dugmici[i].innerHTML = kvizPodaci[trenutni_indeks_pitanja].opcije[i];
    }

    html_broj_pitanja.innerHTML = redni_broj_pitanja;
}

for (let dugme of dugmici) {
    dugme.addEventListener("click", function() {
        if (dugme.innerHTML === kvizPodaci[trenutni_indeks_pitanja].odgovor) {
            poeni++;
            skor.innerHTML = poeni;
        }
        redni_broj_pitanja++;
        osvezi_pitanje_na_ekranu();
    });
}

osvezi_pitanje_na_ekranu();


