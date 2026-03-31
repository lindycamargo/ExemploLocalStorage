const nomeUsuarioInput = document.getElementById("username");
const senhaUsuarioInput = document.getElementById("password");

const tituloContainer = document.getElementById("title");
const btnSair = document.getElementById("sair-btn");

const btnEntrar = document.getElementById("acessar-btn");
const formAcessar = document.getElementById("acessar-form");

const carrinhoContainer = document.getElementById("carrinho-container");
const boasVindas = document.getElementById("boas-vindas");
const btnAdicionar = document.getElementById("adicionar-item");
const nomeItem = document.getElementById("item-nome");
const precoItem = document.getElementById("item-preco");

const listaItens = document.getElementById("lista");

let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

const removerProduto = (index) => {
  produtos.splice(index, 1);
  localStorage.setItem("produtos", JSON.stringify(produtos));
  atualizarLista();
}

const atualizarLista = () => {
  listaItens.innerHTML = "";

  produtos.forEach((produto,index) => {
    let produtoContainer = document.createElement("li");

    produtoContainer.innerHTML = `Nome: ${produto.nome} Preço: R$${produto.preco}`;

    const btnRemover = document.createElement("button");
    btnRemover.classList.add('btnRemover');
    btnRemover.innerHTML = "X";

    produtoContainer.appendChild(btnRemover);
    listaItens.appendChild(produtoContainer);

    btnRemover.addEventListener("click", () => removerProduto(index));
  });
};

const atualizar = () => {
  const nomeUsuario = localStorage.getItem("usuario");

  if (nomeUsuario) {
    formAcessar.classList.add("hidden");
    tituloContainer.classList.add("hidden");
    carrinhoContainer.classList.remove("hidden");
    boasVindas.innerHTML = `Olá, ${nomeUsuario}!`;
  } else {
    formAcessar.classList.remove("hidden");
    tituloContainer.classList.remove("hidden");
    carrinhoContainer.classList.add("hidden");
  }
};

btnEntrar.addEventListener("click", () => {
  const nomeUsuario = nomeUsuarioInput.value;
  const senhaUsuario = senhaUsuarioInput.value;

  if (nomeUsuario && senhaUsuario) {
    localStorage.setItem("usuario", nomeUsuario);
    atualizar();
  }
});

btnSair.addEventListener("click", () => {
  localStorage.clear();
  produtos = [];
  nomeUsuarioInput.value = "";
  senhaUsuarioInput.value = "";
  atualizar();
});

btnAdicionar.addEventListener("click", () => {
  const nome = nomeItem.value;
  const preco = precoItem.value;

  let produto = {
    nome: nome,
    preco: preco,
  };

  if (nome && preco) {
    produtos.push(produto);
    localStorage.setItem("produtos", JSON.stringify(produtos));

    nomeItem.value = "";
    precoItem.value = "";

    atualizarLista();
  }
});

window.addEventListener("storage", (evento) => {
  if (evento.key === "produtos"){
    atualizar();
    atualizarLista();
  }
})

atualizar();
atualizarLista()