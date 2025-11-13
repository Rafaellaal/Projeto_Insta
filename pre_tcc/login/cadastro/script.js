
//seleciona os botões e o body
var publicador = document.querySelector("#publicador");
var estudante = document.querySelector("#estudante");
var body = document.querySelector("body")

// troca entre as telas
publicador.addEventListener("click", function (){
    body.className = "publicador-js";
});

estudante.addEventListener("click", function (){
    body.className = "estudante-js";
    
});



//----------cadastro-----------
const forms = document.querySelectorAll(".formCadastro");

forms.forEach(form => {
  form.addEventListener("submit", (e) => {
    e.preventDefault(); // pra que não recarregue a página

    // Pega os inputs do formulário
    //o "trim" remove espaço em branco
    const [usuarioInput, emailInput, senhaInput] = form.querySelectorAll("input");
    const usuario = usuarioInput.value.trim();
    const email = emailInput.value.trim();
    const senha = senhaInput.value.trim();

    // Validação simples
    if (!usuario || !email || !senha) {
      alert("Por favor, preencha todos os campos!");
      return;
    }

    // Salva os dados no localStorage (que é o próprio pc da pessoa)
    const dados = { usuario, email, senha };
    localStorage.setItem("usuarioCadastrado", JSON.stringify(dados));

    alert("Cadastro realizado com sucesso!");
    form.reset(); // limpa os campos
  });
});