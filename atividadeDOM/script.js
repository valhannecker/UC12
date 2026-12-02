const perfil = document.querySelector(".perfil")

const descricao = document.querySelector("#descricao")

const campo = document.querySelector("#campo")

const botaoAtualizar = document.querySelector("#btnAtualizar")

const botaoTema = document.querySelector("#btnTema")

botaoAtualizar.addEventListener("click", function() {
    if (campo.value !== "") {
        descricao.textContent = campo.value
    }
})


botaoTema.addEventListener("click", function() {

    perfil.classList.toggle("escuro");

});
