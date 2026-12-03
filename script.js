const WHATSAPP = "551145416441";

const produtos = [
  { nome: "Pão Francês (1 un.)", desc: "Quentinho e crocante.", preco: 1.60, cat: "paes", img: "img/pao_frances.jpg" },
  { nome: "Pão de Queijo (1 un.)", desc: "Assado na hora.", preco: 3.90, cat: "paes", img: "img/pao_de_queijo.jpg" },
  { nome: "Bolo de Fubá", desc: "Com pedaços de goiabada.", preco: 12.50, cat: "bolos", img: "img/bolo_de_fuba.jpg" },
  { nome: "Mini Panetone", desc: "Com pedaços de chocolate.", preco: 2.99, cat: "bolos", img: "img/chocotone.jpg" },
  { nome: "Sonho de Creme", desc: "Massa macia com açúcar.", preco: 7.50, cat: "bolos", img: "img/sonho.jpg" },
  { nome: "Coxinha de Frango", desc: "Frango temperado com catupiry.", preco: 8.00, cat: "salgados", img: "img/coxinha.jpg" },
  { nome: "Pão na Chapa", desc: "Com manteiga ou requeijão.", preco: 5.00, cat: "salgados", img: "img/pao_na_chapa.jpg" },
  { nome: "Café Coado (200ml)", desc: "Passado na hora.", preco: 4.50, cat: "bebidas", img: "img/cafe.jpg" },
  { nome: "Pingado", desc: "Café fresco com leite quente.", preco: 5.50, cat: "bebidas", img: "img/pingado.jpg" }
];

let carrinho = [];

function moeda(valor) {
  return "R$ " + valor.toFixed(2).replace(".", ",");
}

function mostrarProdutos(categoria = "todos") {
  const grid = document.getElementById("grid-produtos");
  const lista = categoria === "todos"
    ? produtos
    : produtos.filter((p) => p.cat === categoria);

  grid.innerHTML = lista.map((p) => `
    <div class="card-produto">
      <img src="${p.img}" alt="${p.nome}" class="img-produto" loading="lazy" />
      <div class="card-corpo">
        <div>
          <div class="card-topo">
            <h3>${p.nome}</h3>
            <span class="preco">${moeda(p.preco)}</span>
          </div>
          <p>${p.desc}</p>
        </div>
        <button type="button" class="btn-adicionar" onclick="adicionar('${p.nome}', ${p.preco})">
          + Adicionar
        </button>
      </div>
    </div>
  `).join("");
}

function filtrar(categoria, botao) {
  document.querySelectorAll(".filtro").forEach((b) => b.classList.remove("ativo"));
  botao.classList.add("ativo");
  mostrarProdutos(categoria);
}

function adicionar(nome, preco) {
  const item = carrinho.find((i) => i.nome === nome);
  if (item) {
    item.qtd += 1;
  } else {
    carrinho.push({ nome, preco, qtd: 1 });
  }
  atualizarCarrinho();
}

function alterarQtd(index, delta) {
  carrinho[index].qtd += delta;
  if (carrinho[index].qtd <= 0) {
    carrinho.splice(index, 1);
  }
  atualizarCarrinho();
}

function atualizarCarrinho() {
  const qtdEl = document.getElementById("qtd-carrinho");
  const listaEl = document.getElementById("lista-carrinho");
  const totalEl = document.getElementById("total-carrinho");

  const totalItens = carrinho.reduce((soma, i) => soma + i.qtd, 0);
  const totalValor = carrinho.reduce((soma, i) => soma + i.preco * i.qtd, 0);

  qtdEl.textContent = totalItens;
  totalEl.textContent = moeda(totalValor);

  if (carrinho.length === 0) {
    listaEl.innerHTML = `<p class="vazio">Nenhum item adicionado.</p>`;
    return;
  }

  listaEl.innerHTML = carrinho.map((item, idx) => `
    <div class="item-carrinho">
      <div>
        <strong>${item.nome}</strong>
        <div><small>${moeda(item.preco * item.qtd)}</small></div>
      </div>
      <div class="controles-qtd">
        <button type="button" onclick="alterarQtd(${idx}, -1)">-</button>
        <span>${item.qtd}</span>
        <button type="button" onclick="alterarQtd(${idx}, 1)">+</button>
      </div>
    </div>
  `).join("");
}

function abrirCarrinho() {
  document.getElementById("carrinho-modal").classList.toggle("hidden");
}

function enviarWhatsApp() {
  if (carrinho.length === 0) {
    alert("Adicione algum item primeiro.");
    return;
  }

  const nome = document.getElementById("nome-cliente").value.trim();
  const itens = carrinho.map((i) => `- ${i.qtd}x ${i.nome} (${moeda(i.preco * i.qtd)})`).join("\n");
  const total = carrinho.reduce((soma, i) => soma + i.preco * i.qtd, 0);

  let texto = `Olá, Padaria Rene! Meu pedido:\n\n${itens}\n\nTotal: ${moeda(total)}`;
  if (nome) texto += `\nNome: ${nome}`;

  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank");
}

document.addEventListener("DOMContentLoaded", () => {
  const linkDireto = document.getElementById("link-whats-direto");
  linkDireto.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Olá, Padaria Rene!")}`;
  mostrarProdutos();
});