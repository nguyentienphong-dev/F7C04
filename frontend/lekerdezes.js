// const termekek = [
//     {
//         nev: "Sztereó rádió",
//         ar: 12990,
//         kategoria: "Rádiók",
//         leiras: "Hordozható rádió teleszkópos antennával."
//     },
//     {
//         nev: "Csíptetős mikrofon",
//         ar: 8490,
//         kategoria: "Mikrofonok",
//         leiras: "Beszéd rögzítéséhez interjú közben."
//     },
//     {
//         nev: "Mélynyomó",
//         ar: 69990,
//         kategoria: "Hangfalak",
//         leiras: "A mély hangok megszólaltatásához."
//     },
//     {
//         nev: "DJ-kontroller",
//         ar: 58990,
//         kategoria: "DJ-technika",
//         leiras: "Két zeneszám ritmusának összehangolásához."
//     },
//     {
//         nev: "MP3-lejátszó",
//         ar: 15990,
//         kategoria: "Lejátszók",
//         leiras: "Zenehallgatáshoz utazás közben."
//     },
//     {
//         nev: "Hangprojektor",
//         ar: 47990,
//         kategoria: "Házimozi",
//         leiras: "A televízió hangjának javításához."
//     }
// ];

const tartalom = document.querySelector('#tartalom');


const API = "http://localhost:4000/api/hangeszkozok"

document.querySelector('#LekerdezesGomb').addEventListener('click', Lekerdezes);

function KartyaGeneralas(termek) {   
    tartalom.innerHTML += `
    <div class="col col-sm-12 col-md-4 col-lg-3 my-3">
        <div class="card h-100">
            <div class="card-body">
                <img src="${termek.kep}"
                   class="card-img"
                   alt="${termek.nev}">
                
                <div class="d-flex flex-column">
                    <h5 class="card-title">${termek.nev}</h5>
                    
                    <p class="card-text">${termek.ar}</p>
                    <p class="card-text">${termek.kategoria}</p>
                    <p class="card-text">${termek.leiras}</p>

                    <a class="mt-auto align-self-start btn btn-danger absolute-bottom" onclick="Torles(${termek.id})">Törlés</a>
                </div>
            </div>
        </div>
    </div>
    `
}

function Lekerdezes(){
    fetch(API)
    .then(r => r.json())
    .then(d => {
        tartalom.innerHTML = "";
        d.forEach(termek => {
            KartyaGeneralas(termek);
        })
    })
    .catch(h => console.log("hiba:",h))
}

function Torles(id){
    //http://localhost:4000/api/hangeszkozok + / + id
    console.log(`${API}/${id}`);
    fetch(`${API}/${id}`,{
        method: "DELETE"
    })
    .then(r => r.json())
    .then(d => {
        console.log(d);
        Lekerdezes();
    })
    .catch(h => {
        console.log("hiba", h);
    })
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

    