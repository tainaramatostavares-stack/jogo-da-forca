const secaoJogo = document.querySelector('.jogo');
const botoesInicio = document.querySelector('#botoesInicio');
const divErradas = document.querySelector('.letras-erradas');
const msgPerdeu = document.querySelector('.perdeu');
const msgGanhou = document.querySelector('.ganhou');

let jogoAtivo = false;

function iniciarJogo() {
    secaoJogo.style.display = "block";
    botoesInicio.style.display = "none";
    jogoAtivo = true;
    atualizandoJogo();
}

document.addEventListener("keydown", (event) => {
    if (!jogoAtivo) return;

    const codigoTeclado = event.keyCode;
    if (isLetra(codigoTeclado)) {
        const letra = event.key.toLowerCase();

        if (letrasErradas.includes(letra) || letrasCorretas.includes(letra)) {
            letraRepetida();
        } else {
            if (palavraSecreta.includes(letra)) {
                letrasCorretas.push(letra);
            } else {
                letrasErradas.push(letra);
            }
            atualizandoJogo();
        }
    }
});

function atualizandoJogo() {
    mostrarLetrasErradas();
    mostrarLetrasCertas();
    checarjogo();
}

function mostrarLetrasErradas() {
    divErradas.innerHTML = "";
    letrasErradas.forEach(letra => {
        divErradas.innerHTML += `<span> ${letra.toUpperCase()} </span>`;
    });
}

function mostrarLetrasCertas() {
    const palavraCorreta = document.querySelector(".palavra-secreta");
    palavraCorreta.innerHTML = "";
    palavraSecreta.split("").forEach(letra => {
        if (letrasCorretas.includes(letra)) {
            palavraCorreta.innerHTML += `<span>${letra.toUpperCase()}</span>`;
        } else {
            palavraCorreta.innerHTML += `<span>_</span>`;
        }
    });
}

function letraRepetida() {
    console.log("Você já utilizou essa letra!");
}

function isLetra(codigoTeclado) {
    return codigoTeclado >= 65 && codigoTeclado <= 90;
}

function novoJogo() {
    letrasErradas = [];
    letrasCorretas = [];
    palavraSecreta = palavras[Math.floor(Math.random() * palavras.length)];
    
    if (msgPerdeu) msgPerdeu.style.display = "none";
    if (msgGanhou) msgGanhou.style.display = "none";
    
    pincel.clearRect(0, 0, canvas.width, canvas.height);
    jogoAtivo = true;
    atualizandoJogo();
}

function desistir() {
    location.reload();
}

function checarjogo() {
    const palavraCorreta = document.querySelector(".palavra-secreta");
    desenhaForca();

    if (letrasErradas.length >= 10) {
        jogoAtivo = false;
        if (msgPerdeu) {
            msgPerdeu.textContent = `Fim de jogo! Você perdeu. A palavra era: ${palavraSecreta.toUpperCase()}`;
            msgPerdeu.style.display = "block";
        }
    }

    if (palavraSecreta.toUpperCase() === palavraCorreta.innerText.replace(/\s+/g, '')) {
        jogoAtivo = false;
        if (msgGanhou) {
            msgGanhou.textContent = "Parabéns, você ganhou!";
            msgGanhou.style.display = "block";
        }
    }
}



