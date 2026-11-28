/**
 * Consulta Canônica de CEPs - Divinópolis/MG
 * Sistemas de Informação (2º Período) - UEMG Unidade Carangola
 * JavaScript Vanilla (ES6+)
 */

"use strict";

const DATA_URL = "./data/ceps.json";
const MIN_CHARS = 3;

const FALLBACK_CEPS = [{"cep": "35500-001", "logradouro": "Avenida Primeiro de Junho", "complemento": "até 499/500", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-002", "logradouro": "Avenida Primeiro de Junho", "complemento": "de 501/502 ao fim", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-003", "logradouro": "Avenida Antônio Olímpio de Morais", "complemento": "até 599/600", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-005", "logradouro": "Avenida Getúlio Vargas", "complemento": "até 699/700", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-007", "logradouro": "Avenida Sete de Setembro", "complemento": "até 899/900", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-009", "logradouro": "Avenida 21 de Abril", "complemento": "até 799/800", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-011", "logradouro": "Rua Goiás", "complemento": "até 799/800", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-012", "logradouro": "Rua Goiás", "complemento": "de 801/802 a 1499/1500", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-013", "logradouro": "Rua São Paulo", "complemento": "até 699/700", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-015", "logradouro": "Rua Rio de Janeiro", "complemento": "até 699/700", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-017", "logradouro": "Rua Minas Gerais", "complemento": "até 699/700", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-019", "logradouro": "Rua Espírito Santo", "complemento": "até 599/600", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-021", "logradouro": "Rua Bahia", "complemento": "até 599/600", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-023", "logradouro": "Rua Pernambuco", "complemento": "até 699/700", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-025", "logradouro": "Rua Sergipe", "complemento": "até 599/600", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-027", "logradouro": "Rua Maranhão", "complemento": "até 599/600", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-029", "logradouro": "Rua Ceará", "complemento": "até 599/600", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-031", "logradouro": "Rua Piauí", "complemento": "até 599/600", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-033", "logradouro": "Rua Amazonas", "complemento": "até 599/600", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-035", "logradouro": "Rua Pará", "complemento": "até 599/600", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-037", "logradouro": "Rua Mato Grosso", "complemento": "até 599/600", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-039", "logradouro": "Rua Santa Catarina", "complemento": "até 599/600", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-041", "logradouro": "Rua Rio Grande do Sul", "complemento": "até 699/700", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-044", "logradouro": "Praça Dom Cristiano", "complemento": "Praça da Catedral", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-046", "logradouro": "Praça Governador Benedito Valadares", "complemento": "Praça do Santuário", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-048", "logradouro": "Praça Candidés", "complemento": "", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-052", "logradouro": "Praça da Bandeira", "complemento": "", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-064", "logradouro": "Rua Coronel João Notini", "complemento": "", "bairro": "Centro", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-070", "logradouro": "Rua Pitangui", "complemento": "até 699/700", "bairro": "Bom Pastor", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-110", "logradouro": "Avenida Divino Espírito Santo", "complemento": "", "bairro": "Santo Antônio", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-170", "logradouro": "Rua Bananal", "complemento": "", "bairro": "Vila Belo Horizonte", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35500-284", "logradouro": "Avenida Juscelino Kubitschek", "complemento": "", "bairro": "Santa Clara", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35501-001", "logradouro": "Avenida Paraná", "complemento": "até 1499/1500", "bairro": "São José", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35501-170", "logradouro": "Avenida Paraná", "complemento": "de 2501/2502 ao fim (Campus UEMG Divinópolis)", "bairro": "Jardim Belvedere I", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35501-034", "logradouro": "Rua Castro Alves", "complemento": "", "bairro": "São José", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35501-118", "logradouro": "Praça Nossa Senhora Aparecida", "complemento": "", "bairro": "Bom Pastor", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35501-246", "logradouro": "Rua Duarte", "complemento": "", "bairro": "Jardim Belvedere", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35501-390", "logradouro": "Avenida Autorama", "complemento": "", "bairro": "Santa Rosa", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35502-001", "logradouro": "Rua Carbonita", "complemento": "", "bairro": "Niterói", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35502-074", "logradouro": "Praça Elizeu Zica", "complemento": "", "bairro": "Niterói", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35502-180", "logradouro": "Avenida Amazonas", "complemento": "", "bairro": "Catalão", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35502-634", "logradouro": "Rua Bom Sucesso", "complemento": "", "bairro": "Interlagos", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35504-000", "logradouro": "Avenida Magalhães Pinto", "complemento": "", "bairro": "Niterói", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}, {"cep": "35504-210", "logradouro": "Rua Frei Leão", "complemento": "", "bairro": "Porto Velho", "localidade": "Divinópolis", "uf": "MG", "ibge": "3122306", "ddd": "37"}];

let baseCeps = [];
let sugestoesAtuais = [];
let indiceFocado = -1;
let ultimoTriggerModal = null;

const inputLogradouro = document.getElementById("input-logradouro");
const btnLimpar = document.getElementById("btn-limpar");
const listaSugestoes = document.getElementById("lista-sugestoes");
const statusBusca = document.getElementById("status-busca");

const resultadoCard = document.getElementById("resultado-card");
const resTipo = document.getElementById("res-tipo");
const resLogradouro = document.getElementById("res-logradouro");
const resDetalheLogradouro = document.getElementById("res-detalhe-logradouro");
const resCep = document.getElementById("res-cep");
const resBairro = document.getElementById("res-bairro");
const resLocalidade = document.getElementById("res-localidade");
const resComplemento = document.getElementById("res-complemento");
const btnCopiarCep = document.getElementById("btn-copiar-cep");

function normalizarTexto(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

async function carregarBaseLocal() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const dados = await response.json();
    if (!Array.isArray(dados) || dados.length === 0) {
      throw new Error("JSON inválido ou vazio");
    }

    baseCeps = dados;
    preencherEstatisticas(baseCeps);
    statusBusca.textContent = `${baseCeps.length} registros carregados de ./data/ceps.json. Digite 3+ letras.`;
  } catch (err) {
    console.warn("Usando base embarcada (abertura direta via file://):", err);
    baseCeps = FALLBACK_CEPS;
    preencherEstatisticas(baseCeps);
    statusBusca.textContent = `${baseCeps.length} logradouros de Divinópolis prontos para consulta. Digite 3+ letras.`;
  }
}

function preencherEstatisticas(lista) {
  const total = lista.length;
  const ruas = lista.filter((item) => normalizarTexto(item.logradouro).startsWith("rua")).length;
  const avenidas = lista.filter((item) => normalizarTexto(item.logradouro).startsWith("avenida")).length;
  const pracas = lista.filter((item) => normalizarTexto(item.logradouro).startsWith("praca")).length;

  document.getElementById("stat-total").textContent = total;
  document.getElementById("stat-ruas").textContent = ruas;
  document.getElementById("stat-avenidas").textContent = avenidas;
  document.getElementById("stat-pracas").textContent = pracas;
}

function filtrarLogradouros(termo) {
  const termoNorm = normalizarTexto(termo);

  if (termoNorm.length < MIN_CHARS) {
    fecharSugestoes();
    statusBusca.textContent = `Digite pelo menos ${MIN_CHARS} caracteres para buscar.`;
    return;
  }

  const termoNumerico = termoNorm.replace(/\D/g, "");

  sugestoesAtuais = baseCeps.filter((item) => {
    const logNorm = normalizarTexto(item.logradouro);
    const bairroNorm = normalizarTexto(item.bairro);
    const compNorm = normalizarTexto(item.complemento);
    const cepLimpo = String(item.cep || "").replace(/\D/g, "");

    return (
      logNorm.includes(termoNorm) ||
      bairroNorm.includes(termoNorm) ||
      compNorm.includes(termoNorm) ||
      (termoNumerico.length >= 3 && cepLimpo.includes(termoNumerico))
    );
  });

  renderizarSugestoes(sugestoesAtuais);
}

function renderizarSugestoes(resultados) {
  listaSugestoes.innerHTML = "";
  indiceFocado = -1;

  if (resultados.length === 0) {
    const li = document.createElement("li");
    li.className = "suggestion-empty";
    li.textContent = "Nenhum logradouro encontrado em Divinópolis.";
    listaSugestoes.appendChild(li);
    listaSugestoes.hidden = false;
    inputLogradouro.setAttribute("aria-expanded", "true");
    statusBusca.textContent = "Nenhuma sugestão encontrada.";
    return;
  }

  resultados.slice(0, 20).forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "suggestion-item";
    li.setAttribute("role", "option");
    li.setAttribute("id", `item-sugestao-${index}`);
    li.setAttribute("aria-selected", "false");

    const trecho = item.complemento ? ` (${item.complemento})` : "";

    const titulo = document.createElement("span");
    titulo.className = "suggestion-main";
    titulo.textContent = `${item.logradouro}${trecho}`;

    const sub = document.createElement("span");
    sub.className = "suggestion-sub";

    const bairro = document.createElement("span");
    bairro.textContent = `Bairro: ${item.bairro || "Centro"}`;

    const cep = document.createElement("span");
    cep.className = "suggestion-cep-pill";
    cep.textContent = `CEP ${item.cep}`;

    sub.appendChild(bairro);
    sub.appendChild(cep);

    li.appendChild(titulo);
    li.appendChild(sub);

    li.addEventListener("click", () => selecionarLogradouro(item));
    listaSugestoes.appendChild(li);
  });

  listaSugestoes.hidden = false;
  inputLogradouro.setAttribute("aria-expanded", "true");
  statusBusca.textContent = `${resultados.length} sugestão(ões) encontrada(s).`;
}

function fecharSugestoes() {
  listaSugestoes.hidden = true;
  listaSugestoes.innerHTML = "";
  indiceFocado = -1;
  inputLogradouro.setAttribute("aria-expanded", "false");
}

function selecionarLogradouro(item) {
  inputLogradouro.value = item.logradouro;
  btnLimpar.hidden = false;
  fecharSugestoes();

  const tipo = item.logradouro.split(" ")[0] || "Logradouro";
  resTipo.textContent = `${tipo} • Divinópolis/MG`;
  resLogradouro.textContent = item.logradouro;
  resDetalheLogradouro.textContent = item.logradouro;
  resCep.textContent = item.cep;
  resBairro.textContent = item.bairro || "Não informado";
  resLocalidade.textContent = `${item.localidade || "Divinópolis"} / ${item.uf || "MG"}`;
  resComplemento.textContent = item.complemento || `IBGE ${item.ibge || "3122306"}`;

  btnCopiarCep.textContent = "Copiar CEP";
  resultadoCard.hidden = false;
}

function tratarTeclado(event) {
  const options = listaSugestoes.querySelectorAll(".suggestion-item");
  if (listaSugestoes.hidden || options.length === 0) return;

  if (event.key === "ArrowDown") {
    event.preventDefault();
    indiceFocado = (indiceFocado + 1) % options.length;
    atualizarFoco(options);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    indiceFocado = (indiceFocado - 1 + options.length) % options.length;
    atualizarFoco(options);
  } else if (event.key === "Enter" && indiceFocado >= 0) {
    event.preventDefault();
    selecionarLogradouro(sugestoesAtuais[indiceFocado]);
  } else if (event.key === "Escape") {
    fecharSugestoes();
  }
}

function atualizarFoco(options) {
  options.forEach((opt, i) => {
    const ativo = i === indiceFocado;
    opt.classList.toggle("is-active", ativo);
    opt.setAttribute("aria-selected", String(ativo));
    if (ativo) opt.scrollIntoView({ block: "nearest" });
  });
}

function configurarModais() {
  const abridores = document.querySelectorAll("[data-modal-open]");
  const fechadores = document.querySelectorAll("[data-modal-close]");
  const modais = document.querySelectorAll(".modal-overlay");

  abridores.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-modal-open");
      const modal = document.getElementById(targetId);
      if (!modal) return;

      ultimoTriggerModal = btn;
      modal.hidden = false;
      document.body.style.overflow = "hidden";

      const closeBtn = modal.querySelector(".modal-close");
      if (closeBtn) closeBtn.focus();
    });
  });

  function fecharModais() {
    modais.forEach((m) => {
      m.hidden = true;
    });
    document.body.style.overflow = "";
    if (ultimoTriggerModal) {
      ultimoTriggerModal.focus();
      ultimoTriggerModal = null;
    }
  }

  fechadores.forEach((btn) => btn.addEventListener("click", fecharModais));

  modais.forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) fecharModais();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") fecharModais();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  carregarBaseLocal();
  configurarModais();

  inputLogradouro.addEventListener("input", (e) => {
    const val = e.target.value;
    btnLimpar.hidden = val.length === 0;
    filtrarLogradouros(val);
  });

  inputLogradouro.addEventListener("keydown", tratarTeclado);

  btnLimpar.addEventListener("click", () => {
    inputLogradouro.value = "";
    btnLimpar.hidden = true;
    fecharSugestoes();
    resultadoCard.hidden = true;
    statusBusca.textContent = `Digite pelo menos ${MIN_CHARS} caracteres para buscar.`;
    inputLogradouro.focus();
  });

  document.querySelectorAll("[data-quick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const termo = btn.getAttribute("data-quick") || "";
      inputLogradouro.value = termo;
      btnLimpar.hidden = false;
      filtrarLogradouros(termo);
      inputLogradouro.focus();
    });
  });

  btnCopiarCep.addEventListener("click", async () => {
    const cep = resCep.textContent.trim();
    try {
      await navigator.clipboard.writeText(cep);
      btnCopiarCep.textContent = "Copiado!";
      setTimeout(() => {
        btnCopiarCep.textContent = "Copiar CEP";
      }, 1800);
    } catch {
      btnCopiarCep.textContent = cep;
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".autocomplete-wrapper")) {
      fecharSugestoes();
    }
  });
});
