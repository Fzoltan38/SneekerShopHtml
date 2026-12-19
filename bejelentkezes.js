async function belepes(esemeny) {
    let url = "https://localhost:7237";
    let root = "/users/login";

    esemeny.preventDefault();

    const valasz = await fetch(url + root, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: document.getElementById("email").value,
            password: document.getElementById("password").value
        })
    });

    const eredmeny = await valasz.json();
    alert(eredmeny.message);

    let tarolo = document.getElementById("emlekezz").checked;
    console.log(tarolo);

    if (tarolo == true) {
        tarolo = localStorage
    }
    else {
        tarolo = sessionStorage
    }

    tarolo.setItem("token", eredmeny.token);
    tarolo.setItem("size", eredmeny.result.shoeSize);

    let decode = JSON.parse(atob(tarolo.getItem("token").split(".")[1]));
    console.log(decode.role);

    //tarolo.removeItem("token");

}