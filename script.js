// ============================================
// Atividade 4 — Fundamentos de JavaScript
// Web Academy EAD — Turma 3
// Validação de formulário e interatividade
// ============================================

// Referências aos elementos da página
const form = document.getElementById("formContato");
const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const campoMensagem = document.getElementById("mensagem");
const feedback = document.getElementById("feedback");
const textoNovidade = document.getElementById("textoNovidade");
const btnAtualizar = document.getElementById("btnAtualizar");
const btnCor = document.getElementById("btnCor");

// --------------------------------------------
// a) e b) Validação do formulário antes de enviar
// Alerta caso algum campo esteja vazio.
// --------------------------------------------
form.addEventListener("submit", function (evento) {
  evento.preventDefault(); // impede o envio real do formulário

  const nome = campoNome.value.trim();
  const email = campoEmail.value.trim();
  const mensagem = campoMensagem.value.trim();

  // Verifica campos vazios
  if (nome === "" || email === "" || mensagem === "") {
    alert("Por favor, preencha todos os campos antes de enviar: nome, e-mail e mensagem.");
    return;
  }

  // Validação simples de e-mail
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailValido) {
    alert("Por favor, informe um e-mail válido.");
    campoEmail.focus();
    return;
  }

  // Sucesso (aqui pode entrar o envio para um servidor)
  feedback.textContent = "Mensagem enviada com sucesso, " + nome + "! Entraremos em contato em breve.";
  form.reset();
});

// --------------------------------------------
// c) Botão que troca o texto de um parágrafo
// --------------------------------------------
const mensagens = [
  "Promoção da semana: 20% de desconto em todos os notebooks!",
  "Novidade: chegou a nova linha de smartphones com câmera de 108 MP.",
  "Última chance: fones de ouvido com 30% OFF até sexta-feira!",
  "Agradecemos sua visita! Volte sempre à TechStore."
];
let indiceMensagem = 0;

btnAtualizar.addEventListener("click", function () {
  indiceMensagem = (indiceMensagem + 1) % mensagens.length;
  textoNovidade.textContent = mensagens[indiceMensagem];
});

// --------------------------------------------
// d) Botão que altera a cor de fundo da página
// (e a cor do texto, quando necessário)
// --------------------------------------------
const coresFundo = [
  { fundo: "#f5f6fa", texto: "#333333" }, // padrão (claro)
  { fundo: "#1e1e2f", texto: "#f5f6fa" }, // escuro
  { fundo: "#ffeaa7", texto: "#333333" }, // amarelo suave
  { fundo: "#74b9ff", texto: "#1e1e2f" }  // azul claro
];
let indiceCor = 0;

btnCor.addEventListener("click", function () {
  indiceCor = (indiceCor + 1) % coresFundo.length;
  const cor = coresFundo[indiceCor];
  document.body.style.backgroundColor = cor.fundo;
  document.body.style.color = cor.texto;
  // Ajusta também a cor dos títulos para manter o contraste
  document.querySelectorAll("h2").forEach(function (h) {
    h.style.color = cor.texto;
  });
});
