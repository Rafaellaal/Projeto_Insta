const nomeInput = document.getElementById("nomeS");
const fotoInput = document.getElementById("fotoPerfil");
const btnSalvar = document.getElementById("salvar");

const divForm = document.getElementById("form");
const divEditar = document.getElementById("editar");

const nomeSalvo = document.getElementById("nomeSalvo");
const fotoSalva = document.getElementById("fotoSalva");
const editarBtn = document.getElementById("editarbtn");

// 🔹 Esconde a parte "editar" no começo
divEditar.style.display = "none";

// 🔹 Quando clicar em "Salvar"
btnSalvar.addEventListener("click", () => {
  const nome = nomeInput.value.trim();

  if (!nome && !fotoInput.files[0]) {
    alert("Por favor, digite seu nome e escolha uma foto!");
    return;
  }

  // Se não trocar a foto, mantém a anterior (se existir)
  const fotoExistente = localStorage.getItem("fotoPerfil");

  if (!fotoInput.files[0] && fotoExistente) {
    localStorage.setItem("nomeUsuario", nome);
    alert("Nome salvo com sucesso!");
    mostrarPerfil();
    return;
  }

  // Se tiver nova foto, lê e salva
  if (fotoInput.files[0]) {
    const reader = new FileReader();
    reader.onload = () => {
      localStorage.setItem("nomeUsuario", nome);
      localStorage.setItem("fotoPerfil", reader.result);
      alert("Perfil salvo com sucesso!");
      mostrarPerfil();
    };
    reader.readAsDataURL(fotoInput.files[0]);
  }
});

// 🔹 Função para mostrar o perfil salvo
function mostrarPerfil() {
  const nome = localStorage.getItem("nomeUsuario");
  const foto = localStorage.getItem("fotoPerfil");

  if (nome) {
    nomeSalvo.textContent = nome;
  }
  if (foto) {
    fotoSalva.src = foto;
  } else {
    fotoSalva.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNN-VrOv01DHmMvPfaK-P5w7abCt9AExYUDA&s";
  }

  divForm.style.display = "none";
  divEditar.style.display = "block";
}

// 🔹 Mostrar dados salvos ao abrir a página
window.addEventListener("load", () => {
  const nome = localStorage.getItem("nomeUsuario");
  const foto = localStorage.getItem("fotoPerfil");

  if (nome || foto) {
    mostrarPerfil();
  }
});

// 🔹 Botão para editar novamente
editarBtn.addEventListener("click", () => {
  divEditar.style.display = "none";
  divForm.style.display = "block";
});
