let usuario = document.getElementById("usuario");
let password = document.getElementById("password");
let login = document.getElementById("login");

login.addEventListener("click", function () {
    let nombreUsuario = usuario.value;
    let contrasena = password.value;

    let datos = { username: nombreUsuario, password: contrasena };

    fetch("https://lablsi1.upct.es:8080/minitwitter/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    })
        .then(response => {
            console.log("Código de respuesta del servidor:", response.status);
            if (response.ok) {
                return response.json();
            } else {
                alert(response.status);
            }
        })
        .then(data => {
            if (data) {
                console.log("Respuesta del servidor:", data);
                sessionStorage.setItem("token", data.token);
                sessionStorage.setItem("Id_usuario", data.id_usuario);
                window.location.href = "index.html";
            }
        });
});
