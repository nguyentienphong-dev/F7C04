const termekek = [
    {
        nev: "Sztereó rádió",
        ar: 12990,
        kategoria: "Rádiók",
        leiras: "Hordozható rádió teleszkópos antennával."
    },
    {
        nev: "Csíptetős mikrofon",
        ar: 8490,
        kategoria: "Mikrofonok",
        leiras: "Beszéd rögzítéséhez interjú közben."
    },
    {
        nev: "Mélynyomó",
        ar: 69990,
        kategoria: "Hangfalak",
        leiras: "A mély hangok megszólaltatásához."
    },
    {
        nev: "DJ-kontroller",
        ar: 58990,
        kategoria: "DJ-technika",
        leiras: "Két zeneszám ritmusának összehangolásához."
    },
    {
        nev: "MP3-lejátszó",
        ar: 15990,
        kategoria: "Lejátszók",
        leiras: "Zenehallgatáshoz utazás közben."
    },
    {
        nev: "Hangprojektor",
        ar: 47990,
        kategoria: "Házimozi",
        leiras: "A televízió hangjának javításához."
    }
];

const tartalom = document.querySelector('#tartalom');
tartalom.innerHTML = "";

termekek.forEach(termek => {
    KartyaGeneralas(termek);
})

function KartyaGeneralas(termek) {
    
    tartalom.innerHTML += `
    <div class="col col-sm-12 col-md-4 col-lg-3 my-3">
        <div class="card h-100">
            <div class="card-body">
                <h5 class="card-title">${termek.nev}</h5>
                <p class="card-text">${termek.ar}</p>
                <p class="card-text">${termek.kategoria}</p>
                <p class="card-text">${termek.leiras}</p>
            </div>
        </div>
    </div>
    `

}

    



//    <div class="">
//         <div class="">

//             <img src=""
//                 class=""
//                 alt="">

//                 <div class="d-flex flex-column">
//                     <h5 class=""></h5>
//                     <p class=""></p>
//                     <p class=""></p>
//                     <p class=""></p>
//                     <button type="button" class="mt-auto align-self-start"></button>
//                 </div>
//         </div>

    