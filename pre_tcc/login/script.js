var btn = document.querySelector(".login"); // seleciona o botão 


var emailInterno = "@aluno";
var senhaInterna = "123";

function validar() {
    var email = document.querySelector(".email");
    var senha = document.querySelector(".senha");

    if (email.value == emailInterno && senha.value == senhaInterna) {
        sessionStorage.token = true;
        window.location.href = "/feed_publicador/feeds/feed_1.html"; // vai para a página principal
    } else {
        alert("Dados inválidos");
        
    }

}

btn.addEventListener("click", validar);
