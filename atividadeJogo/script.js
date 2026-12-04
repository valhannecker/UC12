const palavras = ["ACEROLA", "MORANGO", "BANANA", "COMPUTADOR", "GARRAFA", "JAVASCRIPT"]

let palavraSecreta = "";
let erros = 0;
let letrasEscolhidas = [];
let maxErros = 6;

// ELEMENTOS HTML

const elementoPalavra = document.getElementById("palavra");
const elementoTentativas = document.getElementById("tentativas");
const elementoLetras = document.getElementById("letras");
const elementoMensagem = document.getElementById("mensagem");
const botaoReiniciar = document.getElementById("reiniciar");

// ESCOLHER PALAVRA

function escolherPalavra() {

    const indice = Math.floor(Math.random() * palavras.length);

    palavraSecreta = palavras[indice];

}

// MOSTRAR PALAVRA

function mostrarPalavra() {

    elementoPalavra.innerHTML = "";

    for (let i = 0; i < palavraSecreta.length; i++) {

        const letra = document.createElement("span");

        letra.classList.add("letra");

        if (letrasEscolhidas.includes(palavraSecreta[i])) {
            letra.textContent = palavraSecreta[i];
        } else {
            letra.textContent = "";
        }

        elementoPalavra.appendChild(letra);

    }

}

// CRIAR ALFABETO

function criarLetras() {

    const alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    elementoLetras.innerHTML = "";

    for (let i = 0; i < alfabeto.length; i++) {

        const botao = document.createElement("button");

        botao.textContent = alfabeto[i];

        botao.addEventListener("click", function() {
            verificarLetra(alfabeto[i]);
            botao.disabled = true;
        });

        elementoLetras.appendChild(botao);

    }

}

// VERIFICAR LETRA

function verificarLetra(letra) {

    if (letrasEscolhidas.includes(letra)) {
        return;
    }

    letrasEscolhidas.push(letra);

    if (!palavraSecreta.includes(letra)) {
        erros++;
    }

    atualizarJogo();

}

// ATUALIZAR JOGO

function atualizarJogo() {

    mostrarPalavra();

    elementoTentativas.textContent = "Tentativas restantes: " + (maxErros - erros);

    verificarVitoria();

    if (erros >= maxErros) {
        elementoMensagem.textContent = "Você perdeu! A palavra era: " + palavraSecreta;
        finalizarJogo();
    }

}

// VERIFICAR VITÓRIA

function verificarVitoria() {

    let ganhou = true;

    for (let i = 0; i < palavraSecreta.length; i++) {

        if (!letrasEscolhidas.includes(palavraSecreta[i])) {
            ganhou = false;
        }

    }

    if (ganhou) {
        elementoMensagem.textContent = "Parabéns! Você ganhou!";
        finalizarJogo();
    }

}

// FINALIZAR JOGO

function finalizarJogo() {

    const botoes = elementoLetras.querySelectorAll("button");

    botoes.forEach(function(botao) {
        botao.disabled = true;
    });

}

// INICIAR JOGO

function iniciarJogo() {

    erros = 0;
    letrasEscolhidas = [];

    elementoMensagem.textContent = "";

    escolherPalavra();
    mostrarPalavra();
    criarLetras();

    elementoTentativas.textContent = "Tentativas restantes: " + maxErros;

}

botaoReiniciar.addEventListener("click", iniciarJogo);

iniciarJogo();
