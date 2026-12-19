async function regisztralas(esemeny) {
    let url = "https://localhost:7237";
    let root = "/users/newUser";

    esemeny.preventDefault();

    const jelszo = document.getElementById("jelszo").value;
    const jelszo2 = document.getElementById("jelszo2").value;

    if (jelszo !== jelszo2) {
        alert("A két jelszó ne mmgegyező!");
        return;
    }

    const valasz = await fetch(url + root, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: document.getElementById("nev").value,
            email: document.getElementById("email").value,
            password: jelszo,
            passwordAgain: jelszo2,
            shoeSize: Number(document.getElementById("meret").value)
        })
    });

    const eredmeny = await valasz.json();

    alert(eredmeny.message)
}