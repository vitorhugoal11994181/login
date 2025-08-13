// Usuário e senha pré-definidos
const usuarioCorreto = "Vitor Hugo";
const senhaCorreta = "10012020Vi@";

// Seleciona elementos
const loginBtn = document.getElementById("loginBtn");
const mensagem = document.getElementById("mensagem");
const loading = document.getElementById("loading");
const inputUsuario = document.getElementById("usuario");
const inputSenha = document.getElementById("senha");

// Função para validar login
function verificarLogin() {
  const usuario = inputUsuario.value.trim();
  const senha = inputSenha.value.trim();

  if(usuario === usuarioCorreto && senha === senhaCorreta) {
    mensagem.style.color = "#00FFD1";
    mensagem.textContent = "Login bem-sucedido!";
  } else {
    mensagem.style.color = "#FF007F";
    mensagem.textContent = "Usuário ou senha incorretos!";
  }
}

// Mostra loader e verifica login
loginBtn.addEventListener("click", function() {
  loading.style.display = "flex"; // mostra loader

  setTimeout(() => {
    verificarLogin();
    loading.style.display = "none"; // esconde loader
  }, 1500); // simula 1,5s de carregamento
});

// Permite pressionar Enter para enviar login
[inputUsuario, inputSenha].forEach(input => {
  input.addEventListener("keypress", function(event) {
    if(event.key === "Enter") {
      loginBtn.click();
    }
  });
});