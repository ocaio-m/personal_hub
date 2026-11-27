const formConta =  document.getElementById("form-conta");
const listaContas = document.getElementById("lista-contas");
const inputNome = document.getElementById("conta-nome");
const inputValor = document.getElementById ("conta-valor");
/*puxa todos os IDs que inclui no html*/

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

    lucide.createIcons();