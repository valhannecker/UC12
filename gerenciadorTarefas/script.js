const campoInserir = document.querySelector("#campoInserir");

const botaoAdicionar = document.querySelector("#btnInserir");

const areaTarefas = document.querySelector("main");


botaoAdicionar.addEventListener("click", function() {

    const textoTarefa = campoInserir.value;

    if (textoTarefa.trim() === "") {
        alert("Digite uma tarefa!");
        return;
    }

    //criar card
    const novoCard = document.createElement("div");
    const texto = document.createElement("p");
    novoCard.classList.add("card");

    novoCard.textContent = textoTarefa;

    //criar excluir
    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";

    botaoExcluir.classList.add("btnExcluir");

    botaoExcluir.addEventListener("click", function() {
        novoCard.remove();
    });

    // Adicionar botão ao card
    novoCard.appendChild(botaoExcluir);

    // Adicionar card ao main
    areaTarefas.appendChild(novoCard);

    // Limpar campo
    campoInserir.value = "";

});