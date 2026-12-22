 const form = document.querySelector('#form');
const sectionAdicionarPalavra = document.querySelector("#adicionarPalavra");
const novaPalavra = document.querySelector("#nova-palavra");

function adicionarPalavra() {
    sectionAdicionarPalavra.style.display = "block";
    botoesInicio.style.display = "none";
}

const botaoEnviarSalvar = document.querySelector("#enviar-palavra");
botaoEnviarSalvar.addEventListener('click', function(event) {
    event.preventDefault();
    verificandoNovaPalavra();
});

function verificandoNovaPalavra() {
    const palavraLimpa = novaPalavra.value
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    if (palavraLimpa.length <= 0) {
        alert("Por favor, escreva uma palavra!");
    } else if (!/^[a-z]+$/.test(palavraLimpa)) {
        alert("Digite apenas letras, sem espaços ou números.");
    } else if (palavraLimpa.length > 8) {
        alert("A palavra digitada passou do limite máximo de 8 caracteres.");
    } else {
        palavras.push(palavraLimpa);
        novaPalavra.value = "";
        sectionAdicionarPalavra.style.display = "none";
        palavraSecreta = palavraLimpa;
        letrasErradas = [];
        letrasCorretas = [];
        iniciarJogo();
    }
}

const btnCancelar = document.querySelector("#cancelar");
btnCancelar.addEventListener('click', function cancelar(event) {
    event.preventDefault();
    sectionAdicionarPalavra.style.display = "none";
    botoesInicio.style.display = "block";
    novaPalavra.value = "";
});
  
