let listaDeNumerosSorteados = [];
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

// Função para mostrar texto na tela e falar
function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;

    // Fala o texto com ResponsiveVoice
    if (typeof responsiveVoice !== "undefined") {
        responsiveVoice.speak(
            texto,
            'Brazilian Portuguese Female',
            { rate: 1.0 }
        );
    }
}

// Mensagem inicial
function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Jogo do Número Secreto');
    exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');
}

// Inicia o jogo
exibirMensagemInicial();

// Verifica o chute
function verificarChute() {
    let chute = Number(document.querySelector('.container__input').value);

    // Validação
    if (!chute || chute < 1 || chute > 10) {
        exibirTextoNaTela('p', 'Digite um número válido entre 1 e 10.');
        limparCampoDeChute();
        return;
    }

    // Acertou
    if (chute === numeroSecreto) {

        exibirTextoNaTela('h1', 'Parabéns! Você acertou!');

        let palavraTentativas = tentativas === 1 ? 'tentativa' : 'tentativas';

        exibirTextoNaTela(
            'p',
            `Você descobriu o número secreto em ${tentativas} ${palavraTentativas}!`
        );

        // Ativa botão
        document.getElementById('reiniciar')
            .removeAttribute('disabled');

    } 
    // Errou
    else {

        if (chute > numeroSecreto) {
            exibirTextoNaTela('p', 'O número secreto é menor que ' + chute);
        } else {
            exibirTextoNaTela('p', 'O número secreto é maior que ' + chute);
        }

        tentativas++;
    }

    limparCampoDeChute();
}

// Gera número aleatório sem repetir
function gerarNumeroAleatorio() {

    let numeroEscolhido = Math.floor(Math.random() * 10) + 1;

    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } 
    else {

        listaDeNumerosSorteados.push(numeroEscolhido);

        // Debug no console
        console.log('Lista de sorteados:', listaDeNumerosSorteados);
        console.log('Número secreto:', numeroEscolhido);

        return numeroEscolhido;
    }
}

// Limpa campo
function limparCampoDeChute() {
    let campo = document.querySelector('.container__input');
    campo.value = '';
    campo.focus();
}

// Reinicia jogo
function reiniciarJogo() {

    listaDeNumerosSorteados = [];
    numeroSecreto = gerarNumeroAleatorio();
    tentativas = 1;

    exibirMensagemInicial();
    limparCampoDeChute();

    document.getElementById('reiniciar')
        .setAttribute('disabled', true);
}