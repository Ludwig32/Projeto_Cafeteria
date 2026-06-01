const formulario = document.getElementById("loginForm");

function fazerLogin() {
    alert("Login realizado com sucesso!");

    window.location.href = "index.html";
}

formulario.addEventListener("submit", fazerLogin);