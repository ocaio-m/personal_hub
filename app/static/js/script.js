const formConta =  document.getElementById("form-conta");
const listaContas = document.getElementById("lista-contas");
const inputNome = document.getElementById("conta-nome");
const inputValor = document.getElementById ("conta-valor");
const formDespesa = document.getElementById("form-despesa");
const listaDespesas = document.getElementById("lista_despesas");
const inputDespesaValor = document.getElementById("despesa-valor");
const inputDespesaCategoria = document.getElementById("despesa-categoria");
const inputDespesaPagamento = document.getElementById("despesa-forma-pagamento");
const inputDespesaNome = document.getElementById("nome-despesa");
const formSalario = document.getElementById("form-salario");
const formPlantao = document.getElementById("form-plantao");
const inputSalario = document.getElementById("valor-salario");
const inputPlantao = document.getElementById("valor-plantao");
const displaySalario = document.getElementById("salario_mensal");
const displayPlantao = document.getElementById("plantao");

/*puxa todos os IDs que inclui no html*/

let salarioBase = 0;
let totalPlantao = 0;

const cartoes = {
    Nubank: {
        limiteTotal: 950,
        limiteUtilizado:700
    },
    Bradesco: {
        limiteTotal: 450,
        limiteUtilizado:450
    },
    "Mercado Pago": {
        limiteTotal: 300,
        limiteUtilizado:0
    }
};

function adicionarSalario(valor) {
    salarioBase += valor;
    atualizarValores();
}

function adicionarPlantao(valor) {
    totalPlantao += valor;
    atualizarValores();
}
function atualizarValores() {
    const salarioTotal = salarioBase + totalPlantao;

    displaySalario.textContent = formatarMoeda(salarioTotal);
    displayPlantao.textContent = formatarMoeda(totalPlantao);
}

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}


function adicionarConta (nome, valor){
    const li = document.createElement("li")/*criando um elemento novo na memoria*/
    li.classList.add("conta"); 
    li.dataset.valor = valor;

    const label = document.createElement("label")
    label.classList.add("conta_label");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("conta_check");

    const spanNome = document.createElement("span")
    spanNome.classList.add("conta_nome");
    spanNome.textContent = nome;

    const spanValor = document.createElement("span");
    spanValor.classList.add("conta_valor");
    spanValor.textContent = formatarMoeda(valor);
    
    label.append(checkbox, spanNome);
    li.append(label, spanValor);

    listaContas.prepend(li);
}
const iconesCategoria = {
    Alimentacao: {
        icone: "utensils",
        cor: "categoria-alimentacao"
    },
    Transporte: {
        icone: "car-front",
        cor: "categoria-transporte"
    },
    Moradia: {
        icone: "house",
        cor: "categoria-moradia"
    },
    Saude: {
        icone: "heart-pulse",
        cor: "categoria-saude"
    },
    Lazer: {
        icone: "gamepad-2",
        cor: "categoria-lazer"
    },
    Educação: {
        icone: "graduation-cap",
        cor: "categoria-educacao"
    },
    Outros: {
        icone: "tag",
        cor: "categoria-outros"
    }
};

const iconesPagamento = {
    Nubank: {
        icone: "credit-card",
        cor: "pagamento-nubank"
    },
    Bradesco: {
        icone: "credit-card",
        cor: "pagamento-bradesco"
    },
    "Mercado Pago": {
        icone: "credit-card",
        cor: "pagamento-mercado-pago"
    },
    Santander: {
        icone: "credit-card",
        cor: "pagamento-santander"
    },
    pix: {
        icone: "qr-code",
        cor: "pagamento-pix"
    }
};

function adicionarDespesa(valor, _nome, _categoria, _pagamento) {
    const linha = document.createElement("tr");

    const colunaNome = document.createElement("td");
    const colunaCategoria = document.createElement("td");

    const dadosCategoria = iconesCategoria[_categoria];

    const icone = document.createElement("i");
    icone.setAttribute("data-lucide", dadosCategoria.icone);
    icone.classList.add(dadosCategoria.cor);

    const textoCategoria = document.createElement("span");
    textoCategoria.textContent = _categoria;

    colunaCategoria.append(icone, textoCategoria);

    const colunaPagamento = document.createElement("td");
    const dadosPagamento = iconesPagamento[_pagamento];

    const iconePagamento = document.createElement("i");
    iconePagamento.setAttribute("data-lucide", dadosPagamento.icone);
    iconePagamento.classList.add(dadosPagamento.cor);

    const textoPagamento = document.createElement("span");
    textoPagamento.textContent = _pagamento;

    colunaPagamento.append(iconePagamento, textoPagamento);

    const colunaValor = document.createElement("td");




    colunaNome.textContent = _nome;
    colunaValor.textContent = formatarMoeda(valor);

    linha.append(colunaNome, colunaCategoria, colunaPagamento, colunaValor);

    listaDespesas.prepend(linha);

    lucide.createIcons();
}



formConta.addEventListener("submit", function (evento) {
     evento.preventDefault();
     const nome  = inputNome.value.trim();
     const valor = parseFloat(inputValor.value);

     if (nome === "" || isNaN(valor)) {
        return;
        }
     adicionarConta(nome, valor);
     formConta.reset();
     inputNome.focus();
    });

formDespesa.addEventListener("submit", function (evento) {
     evento.preventDefault();
     const valor = parseFloat(inputDespesaValor.value);
     const nome = inputDespesaNome.value.trim();
     const categoria = inputDespesaCategoria.value.trim();
     const pagamento = inputDespesaPagamento.value.trim();

     if (isNaN(valor)) {
        return;
     }
     adicionarDespesa(valor, nome, categoria, pagamento);
     formDespesa.reset();
     inputDespesaValor.focus();
    });

formSalario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const valor = parseFloat(inputSalario.value);
    

    if (isNaN(valor) || valor < 0) {
        return;
    }
    adicionarSalario(valor);
    formSalario.reset();
    inputSalario.focus();
});
formPlantao.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const valor = parseFloat(inputPlantao.value);

    if (isNaN(valor) || valor < 0) {
        return;
    }
    adicionarPlantao(valor);
    formPlantao.reset();
    inputPlantao.focus();
});


    lucide.createIcons();