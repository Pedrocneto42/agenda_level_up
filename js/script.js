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

// ===== Elementos da página =====
const listaMissoes = document.querySelector("#listaMissoes");
const contadorTotal = document.querySelector("#contadorTotal");
const contadorPendentes = document.querySelector("#contadorPendentes");
const contadorConcluidas = document.querySelector("#contadorConcluidas");
const textoProgresso = document.querySelector("#textoProgresso");
const barraProgresso = document.querySelector("#barraProgresso");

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
  card.appendChild(corpo);
  coluna.appendChild(card);

  return coluna;
}

// Limpa a lista e desenha os cards
function mostrarAtividades() {
  listaMissoes.textContent = "";

  for (let i = 0; i < atividades.length; i++) {
    const card = criarCard(atividades[i]);
    listaMissoes.appendChild(card);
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

// ===== Início =====
atualizarTela();