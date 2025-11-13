// ======== ELEMENTOS DA INTERFACE ========
const criar = document.getElementById("criar"); // botão "+"
const formContainer = document.querySelector(".criarP"); // formulário
const semPost = document.querySelector(".semPost"); // texto "sem posts"
const post = document.getElementById("post"); // container do post
const btnPostar = document.getElementById("btnPostar"); // botão "Postar"
const descricao = document.getElementById("descricao"); // descrição
const imagem = document.getElementById("imgm"); // imagem do post

// ======== ELEMENTOS DO POST ========
const postDescricao = document.getElementById("Pdescricao");
const postImagem = document.getElementById("Pimagem");
const imgPerfil = document.getElementById("imgPerfil");
const postTitulo = document.getElementById("Ptitulo");

// ======== ESTADO INICIAL ========
formContainer.style.display = "none";
post.style.display = "none";

// ======== MOSTRAR O FORMULÁRIO ========
criar.addEventListener("click", () => {
  formContainer.style.display = "block";
  semPost.style.display = "none";
  criar.style.display = "none";
});

// ======== PUBLICAR O POST ========
btnPostar.addEventListener("click", (e) => {
  e.preventDefault(); // evita reload

  if (descricao.value.trim() && imagem.files[0]) {
    const reader = new FileReader();

    reader.onload = () => {
      // Pega nome e foto salvos do perfil
      const nomeUsuario = localStorage.getItem("nomeUsuario");
      const fotoPerfil = localStorage.getItem("fotoPerfil");

      // Define o conteúdo do post
      

      
  // limpa o conteúdo anterior
  postDescricao.textContent = "";

  // cria o nome em negrito
  const strong = document.createElement("strong");
  strong.textContent = (nomeUsuario || "Usuário") + ": ";

  // adiciona o nome e depois a descrição
  postDescricao.appendChild(strong);
  postDescricao.appendChild(document.createTextNode(descricao.value.trim()));

      //curtir
curtir.addEventListener("click", () => {
  if (curtir.classList.contains("fa-regular")) {
    curtir.classList.remove("fa-regular");
    curtir.classList.add("fa-solid");
    curtir.style.color = "red";
  } else {
    curtir.classList.remove("fa-solid");
    curtir.classList.add("fa-regular");
    curtir.style.color = "black";
  }
});

//favoritar
salvar.addEventListener("click", () => {
  salvar.classList.toggle("fa-solid");
});

//comentarios
let campoComentario = null;

comentar.addEventListener("click", () => {
  if (!campoComentario) {
    campoComentario = document.createElement("input");
    campoComentario.placeholder = "Escreva um comentário...";
    comentarios.appendChild(campoComentario);

    campoComentario.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && campoComentario.value.trim() !== "") {
        const p = document.createElement("p");
        p.textContent = campoComentario.value;
        comentarios.appendChild(p);
        campoComentario.value = "";
      }
    });
  } else {
    campoComentario.style.display =
      campoComentario.style.display === "none" ? "block" : "none";
  }
});


      postImagem.src = reader.result;
      postTitulo.textContent = nomeUsuario || "Usuário";
      imgPerfil.src =
        fotoPerfil ||
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNN-VrOv01DHmMvPfaK-P5w7abCt9AExYUDA&s";

      // Mostra o post e esconde o form
      post.style.display = "block";
      formContainer.style.display = "none";
      criar.style.display = "block";

      // Limpa campos
      descricao.value = "";
      imagem.value = "";
    };

    reader.readAsDataURL(imagem.files[0]);
  } else {
    alert("Preencha a descrição e selecione uma imagem antes de postar!");
  }
});
