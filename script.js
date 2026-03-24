const input = document.getElementById("inputTarefa");
const btnAdicionar = document.getElementById("btnAdicionar");
const lista = document.getElementById("lista");
const btnTema = document.getElementById("tema");

const btnTodas = document.getElementById("todas");
const btnPendentes = document.getElementById("pendentes");
const btnConcluidas = document.getElementById("concluidas");

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
let filtroAtual = "todas";

let nome = localStorage.getItem("nomeUsuario");

if (!nome) {
  nome = prompt("Digite seu nome:");

  while (!nome || nome.trim() === "") {
    nome = prompt("Nome inválido. Digite seu nome:");
  }

  localStorage.setItem("nomeUsuario", nome);
}

const h2 = document.createElement("h2");
h2.innerHTML = `👤 Olá, ${nome}`;
document.querySelector(".app").prepend(h2);

function salvar() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function renderizar() {
  lista.innerHTML = "";

  let tarefasFiltradas = tarefas;

  if (filtroAtual === "pendentes") {
    tarefasFiltradas = tarefas.filter(t => !t.concluida);
  }

  if (filtroAtual === "concluidas") {
    tarefasFiltradas = tarefas.filter(t => t.concluida);
  }

  tarefasFiltradas.forEach((tarefa, index) => {
    const li = document.createElement("li");

    if (tarefa.concluida) {
      li.classList.add("concluida");
    }

    li.innerHTML = `
      <span>${tarefa.concluida ? "✔ " : ""}${tarefa.texto}</span>
      <div class="acoes">
        <button class="remover">🗑</button>
      </div>
    `;

    li.addEventListener("click", () => {
      tarefa.concluida = !tarefa.concluida;
      salvar();
      renderizar();
    });

    li.querySelector(".remover").addEventListener("click", (e) => {
      e.stopPropagation();
      tarefas.splice(index, 1);
      salvar();
      renderizar();
    });

    lista.appendChild(li);
  });
}

btnAdicionar.innerHTML = "➕";

btnAdicionar.addEventListener("click", () => {
  const texto = input.value.trim();

  if (texto === "") return;

  tarefas.push({
    texto: texto,
    concluida: false
  });

  input.value = "";
  salvar();
  renderizar();
});

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    btnAdicionar.click();
  }
});

btnTodas.innerHTML = "📋 Todas";
btnPendentes.innerHTML = "🕒 Pendentes";
btnConcluidas.innerHTML = "✅ Concluídas";

btnTodas.addEventListener("click", () => {
  filtroAtual = "todas";
  renderizar();
});

btnPendentes.addEventListener("click", () => {
  filtroAtual = "pendentes";
  renderizar();
});

btnConcluidas.addEventListener("click", () => {
  filtroAtual = "concluidas";
  renderizar();
});

function atualizarIconeTema() {
  if (document.body.classList.contains("dark")) {
    btnTema.innerHTML = "☀️";
  } else {
    btnTema.innerHTML = "🌙";
  }
}

const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "dark") {
  document.body.classList.add("dark");
}

atualizarIconeTema();

btnTema.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("tema", "dark");
  } else {
    localStorage.setItem("tema", "light");
  }

  atualizarIconeTema();
});

renderizar();