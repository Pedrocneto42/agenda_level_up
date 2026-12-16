// ===== Dados =====
let atividades = [
  {
    id: 1,
    disciplina: "Front-End II",
    descricao: "Entregar projeto da agenda",
    data: "2026-12-17",
    prioridade: "Alta",
    concluida: false
  },
  {
    id: 2,
    disciplina: "Banco de Dados",
    descricao: "Revisar consultas SQL",
    data: "2026-12-18",
    prioridade: "Média",
    concluida: true
  },
  {
    id: 3,
    disciplina: "Inglês",
    descricao: "Estudar vocabulário",
    data: "2026-12-20",
    prioridade: "Baixa",
    concluida: false
  }
];

let proximoId = 4;
let idParaExcluir = null;

// ===== Elementos da página =====
const listaMissoes = document.querySelector("#listaMissoes");
const contadorTotal = document.querySelector("#contadorTotal");
const contadorPendentes = document.querySelector("#contadorPendentes");
const contadorConcluidas = document.querySelector("#contadorConcluidas");
const textoProgresso = document.querySelector("#textoProgresso");
const barraProgresso = document.querySelector("#barraProgresso");

const formAtividade = document.querySelector("#formAtividade");
const campoDisciplina = document.querySelector("#disciplina");
const campoAtividade = document.querySelector("#atividade");
const campoData = document.querySelector("#dataEntrega");
const campoPrioridade = document.querySelector("#prioridade");
const erroDisciplina = document.querySelector("#erroDisciplina");
const erroAtividade = document.querySelector("#erroAtividade");
const erroData = document.querySelector("#erroData");
const erroPrioridade = document.querySelector("#erroPrioridade");
const alertaCadastro = document.querySelector("#alertaCadastro");
const botaoConfirmarExclusao = document.querySelector("#botaoConfirmarExclusao");
const modalExcluir = new bootstrap.Modal(document.querySelector("#modalExcluir"));
const campoBusca = document.querySelector("#busca");
const filtroPrioridade = document.querySelector("#filtroPrioridade");
const mensagemVazia = document.querySelector("#mensagemVazia");

// ===== Funções =====

// Transforma "2026-12-17" em "17/12/2026"
function formatarData(data) {
  const partes = data.split("-");
  return partes[2] + "/" + partes[1] + "/" + partes[0];
}

// Cria o card de uma atividade
function criarCard(atividade) {
  const coluna = document.createElement("div");
  coluna.className = "col-12 col-md-6";

  const card = document.createElement("div");
  card.className = "card missao h-100";
  if (atividade.concluida) {
    card.classList.add("concluida");
  }

  const corpo = document.createElement("div");
  corpo.className = "card-body";

  const titulo = document.createElement("h3");
  titulo.className = "h5 texto-missao";
  titulo.textContent = atividade.disciplina;

  const descricao = document.createElement("p");
  descricao.className = "texto-missao";
  descricao.textContent = atividade.descricao;

  const data = document.createElement("p");
  data.textContent = "Entrega: " + formatarData(atividade.data);

  const prioridade = document.createElement("p");
  prioridade.className = "prioridade";
  prioridade.textContent = "Prioridade: " + atividade.prioridade;

  corpo.appendChild(titulo);
  corpo.appendChild(descricao);
  corpo.appendChild(data);
  corpo.appendChild(prioridade);
    const botaoConcluir = document.createElement("button");
  botaoConcluir.type = "button";
  botaoConcluir.className = "btn btn-success btn-sm me-2";
  botaoConcluir.textContent = "Concluir";
  if (atividade.concluida) {
    botaoConcluir.textContent = "Concluída";
    botaoConcluir.disabled = true;
  }
  botaoConcluir.addEventListener("click", function () {
    concluirAtividade(atividade.id);
  });

  const botaoExcluir = document.createElement("button");
  botaoExcluir.type = "button";
  botaoExcluir.className = "btn btn-danger btn-sm";
  botaoExcluir.textContent = "Excluir";
  botaoExcluir.addEventListener("click", function () {
    abrirModalExcluir(atividade.id);
  });

  corpo.appendChild(botaoConcluir);
  corpo.appendChild(botaoExcluir);
  card.appendChild(corpo);
  coluna.appendChild(card);

  return coluna;
}

// Devolve só as atividades que passam na busca e no filtro
function filtrarAtividades() {
  const texto = campoBusca.value.trim().toLowerCase();
  const prioridade = filtroPrioridade.value;
  const resultado = [];

  for (let i = 0; i < atividades.length; i++) {
    const atividade = atividades[i];
    const conteudo = (atividade.disciplina + " " + atividade.descricao).toLowerCase();

    const passouNaBusca = conteudo.includes(texto);
    const passouNoFiltro = prioridade === "" || atividade.prioridade === prioridade;

    if (passouNaBusca && passouNoFiltro) {
      resultado.push(atividade);
    }
  }

  return resultado;
}

// Limpa a lista e desenha os cards filtrados
function mostrarAtividades() {
  const filtradas = filtrarAtividades();
  listaMissoes.textContent = "";

  for (let i = 0; i < filtradas.length; i++) {
    const card = criarCard(filtradas[i]);
    listaMissoes.appendChild(card);
  }

  if (filtradas.length === 0) {
    mensagemVazia.classList.remove("d-none");
  } else {
    mensagemVazia.classList.add("d-none");
  }
}

// Atualiza os números e a barra de progresso
function atualizarContadores() {
  const total = atividades.length;
  let concluidas = 0;

  for (let i = 0; i < atividades.length; i++) {
    if (atividades[i].concluida) {
      concluidas++;
    }
  }

  let porcentagem = 0;
  if (total > 0) {
    porcentagem = Math.round((concluidas / total) * 100);
  }

  contadorTotal.textContent = total;
  contadorPendentes.textContent = total - concluidas;
  contadorConcluidas.textContent = concluidas;
  textoProgresso.textContent = concluidas + " de " + total + " concluídas";
  barraProgresso.style.width = porcentagem + "%";
}

// Redesenha tudo
function atualizarTela() {
  mostrarAtividades();
  atualizarContadores();
}

// Apaga as mensagens de erro anteriores
function limparErros() {
  erroDisciplina.textContent = "";
  erroAtividade.textContent = "";
  erroData.textContent = "";
  erroPrioridade.textContent = "";
}

// Confere os campos e devolve true ou false
function validarFormulario() {
  let valido = true;
  limparErros();

  if (campoDisciplina.value.trim().length < 3) {
    erroDisciplina.textContent = "Digite pelo menos 3 caracteres.";
    valido = false;
  }

  if (campoAtividade.value.trim().length < 3) {
    erroAtividade.textContent = "Digite pelo menos 3 caracteres.";
    valido = false;
  }

  if (campoData.value === "") {
    erroData.textContent = "Escolha a data de entrega.";
    valido = false;
  }

  if (campoPrioridade.value === "") {
    erroPrioridade.textContent = "Escolha a prioridade.";
    valido = false;
  }

  return valido;
}

// Cria o objeto e coloca no array
function cadastrarAtividade() {
  const novaAtividade = {
    id: proximoId,
    disciplina: campoDisciplina.value.trim(),
    descricao: campoAtividade.value.trim(),
    data: campoData.value,
    prioridade: campoPrioridade.value,
    concluida: false
  };

  atividades.push(novaAtividade);
  proximoId++;
}

// Mostra o alert do Bootstrap
function mostrarAlerta(mensagem) {
  alertaCadastro.textContent = mensagem;
  alertaCadastro.classList.remove("d-none");
}


// Marca a atividade como concluída
function concluirAtividade(id) {
  for (let i = 0; i < atividades.length; i++) {
    if (atividades[i].id === id) {
      atividades[i].concluida = true;
    }
  }
  atualizarTela();
}

// Guarda o id e abre o modal
function abrirModalExcluir(id) {
  idParaExcluir = id;
  modalExcluir.show();
}

// Remove a atividade escolhida do array
function confirmarExclusao() {
  for (let i = 0; i < atividades.length; i++) {
    if (atividades[i].id === idParaExcluir) {
      atividades.splice(i, 1);
      break;
    }
  }
  idParaExcluir = null;
  modalExcluir.hide();
  atualizarTela();
}
// ===== Eventos =====
formAtividade.addEventListener("submit", function (evento) {
  evento.preventDefault();
  alertaCadastro.classList.add("d-none");

  if (validarFormulario()) {
    cadastrarAtividade();
    formAtividade.reset();
    mostrarAlerta("Missão cadastrada!");
    atualizarTela();
  }
});

campoBusca.addEventListener("input", mostrarAtividades);
filtroPrioridade.addEventListener("change", mostrarAtividades);
botaoConfirmarExclusao.addEventListener("click", confirmarExclusao);
// ===== Início =====
atualizarTela();