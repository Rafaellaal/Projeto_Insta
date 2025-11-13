document.addEventListener("DOMContentLoaded", () => {
  const btnPostar = document.getElementById("btnPostar");
  const descricao = document.getElementById("descricao");
  const imagemInput = document.getElementById("imgm");
  const feed = document.getElementById("feed");
  const semPost = document.querySelector(".semPost");
  const criarBtn = document.getElementById("criar");

  // Puxa nome e foto salvos no localStorage
  const nomeUsuario = localStorage.getItem("nomeUsuario") || "Usuário";
  const fotoUsuario =
    localStorage.getItem("fotoUsuario") ||
    "https://i.pinimg.com/736x/8b/94/43/8b944302061346adffb2d2261895cc8e.jpg";

  criarBtn.addEventListener("click", () => {
    document.querySelector(".criarP").style.display = "block";
  });

  btnPostar.addEventListener("click", () => {
    const descricaoValor = descricao.value.trim();
    const imagemArquivo = imagemInput.files[0];

    if (!descricaoValor && !imagemArquivo) {
      alert("Escreva algo ou adicione uma imagem para postar.");
      return;
    }

    if (semPost) semPost.style.display = "none";

    const postDiv = document.createElement("div");
    postDiv.classList.add("post");

    // topo do post (foto e nome)
    const topo = document.createElement("div");
    topo.classList.add("topoPost");

    const imgPerfil = document.createElement("img");
    imgPerfil.classList.add("perfil");
    imgPerfil.src = fotoUsuario;

    const nome = document.createElement("h3");
    nome.textContent = nomeUsuario;

    topo.appendChild(imgPerfil);
    topo.appendChild(nome);

    // imagem do post
    const imgPost = document.createElement("img");
    imgPost.classList.add("imagemPost");

    // descrição com o nome do usuário
    const descricaoP = document.createElement("p");
    descricaoP.textContent = `${nomeUsuario}: ${descricaoValor}`;

    // ícones
    const icones = document.createElement("div");
    icones.classList.add("icones");

    const inDiv = document.createElement("div");
    inDiv.classList.add("in");

    const coracao = document.createElement("i");
    coracao.classList.add("fa-regular", "fa-heart");

    const comentar = document.createElement("i");
    comentar.classList.add("fa-regular", "fa-comment", "comentar");

    const enviar = document.createElement("i");
    enviar.classList.add("fa-regular", "fa-paper-plane");

    inDiv.append(coracao, comentar, enviar);

    const conDiv = document.createElement("div");
    conDiv.classList.add("con");

    const salvar = document.createElement("i");
    salvar.classList.add("fa-regular", "fa-bookmark");

    conDiv.appendChild(salvar);
    icones.append(inDiv, conDiv);

    // comentários
    const comentariosDiv = document.createElement("div");
    comentariosDiv.classList.add("comentarios");

    comentar.addEventListener("click", () => {
      const texto = prompt("Digite seu comentário:");
      if (texto && texto.trim() !== "") {
        const novoComentario = document.createElement("p");
        novoComentario.textContent = `${nomeUsuario}: ${texto}`;
        comentariosDiv.appendChild(novoComentario);
      }
    });

    // Função para montar e mostrar o post
    const mostrarPost = () => {
      postDiv.append(topo, imgPost, descricaoP, icones, comentariosDiv);
      feed.prepend(postDiv);
      descricao.value = "";
      imagemInput.value = "";
    };  

    // Se tiver imagem, carrega antes de mostrar
    if (imagemArquivo) {
      const reader = new FileReader();
      reader.onload = (e) => {
        imgPost.src = e.target.result;
        mostrarPost();
      };
      reader.readAsDataURL(imagemArquivo);
    } else {
      mostrarPost();
    }
  });
});
