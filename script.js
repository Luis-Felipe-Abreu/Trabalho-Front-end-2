const form = document.getElementById("rockForm");

const isEmailValid = email =>
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(email);

form.addEventListener("submit", e => {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const sobrenome = document.getElementById("sobrenome").value.trim();
  const email = document.getElementById("email").value.trim();
  const idade = parseInt(document.getElementById("idade").value.trim());
  const msgErro = document.getElementById("mensagem-erro");

  if (nome.length < 3 || sobrenome.length < 3) {
    msgErro.textContent = "Nome e sobrenome devem ter pelo menos 3 caracteres.";
    return;
  }
  if (!isEmailValid(email)) {
    msgErro.textContent = "Digite um e-mail válido.";
    return;
  }
  if (isNaN(idade) || idade <= 0 || idade >= 120) {
    msgErro.textContent = "Idade inválida.";
    return;
  }

  msgErro.textContent = "";
  localStorage.setItem("dadosForm", JSON.stringify({ nome, sobrenome, email, idade }));
  window.location.href = "confirmation.html";
});
