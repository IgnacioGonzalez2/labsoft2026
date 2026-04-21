let token = sessionStorage.getItem("token");

if (token === null) {
    window.location.href = "login.html";
} else {
    console.log("Acceso concedido. El token es:", token);
}
