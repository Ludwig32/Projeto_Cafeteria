let formulario = document.getElementById("cadastroForm");

formulario.addEventListener("submit", function() {

    let senha = document.getElementById("senha").value;
    let confirmar = document.getElementById("confirmarSenha").value;

    if (senha == confirmar) {
        alert("Conta criada com sucesso!");
    } else {
        alert("As senhas são diferentes!");
    }

});