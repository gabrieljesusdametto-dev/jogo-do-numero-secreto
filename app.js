let numeroSorteados = [];
let numeroLimite = 10;
let numeroSecreto = NumeroAleatorio();
let tentativas = 1;

function exibirTexto(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

function telaInicial(){
    exibirTexto('h1', 'Jogo do número secreto');
    exibirTexto('p', 'Escolha um número entre 1 e 10');
}

telaInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;

    if (chute == numeroSecreto) {
        exibirTexto('h1', 'PARABENS!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você acertou o número secreto ${numeroSecreto}, com ${tentativas} ${palavraTentativa}!`;
        exibirTexto('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else if (chute > numeroSecreto) {
        exibirTexto('p', `O número é menor que ${chute}!`);
    } else {
        exibirTexto('p', `O número é maior que ${chute}`);
    }
    tentativas++;
    limparCampo();
}

function NumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeElementos = numeroSorteados.length;

    if (quantidadeElementos == numeroLimite) {
        numeroSorteados = [];
    }

    if (numeroSorteados.includes(numeroEscolhido)) {
        return NumeroAleatorio();
    } else {
        numeroSorteados.push(numeroEscolhido)
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = NumeroAleatorio();
    limparCampo();
    tentativas = 1;
    telaInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}
