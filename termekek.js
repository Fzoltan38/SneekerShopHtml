async function termekBetoltese() {
    let url = "https://localhost:7237";
    let root = "/products";

    const valasz = await fetch(url + root);
    const eredmeny = await valasz.json();

    const sablon = document.getElementById("kartyaSablon");

    for (let termek of eredmeny.result) {
        const kartya = sablon.content.cloneNode(true);

        kartya.querySelector("img").src = termek.image;
        kartya.querySelector("img").alt = termek.name;
        kartya.querySelector("img").title = termek.name;
        kartya.querySelector("h3").textContent = termek.name;
        kartya.querySelector(".ar").textContent = termek.price + "Ft";

        const meret = kartya.querySelector(".meret");
        const darab = kartya.querySelector(".darab");

        meret.value = 40;

        kartya.querySelector("button").onclick = function () {
            alert("Még nincs azonosítás");
        }

        document.querySelector(".termekek").append(kartya);

    }

}

termekBetoltese();