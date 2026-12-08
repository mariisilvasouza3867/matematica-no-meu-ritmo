// ==========================================
// MATEMÁTICA NO MEU RITMO
// 4 operações com 6 exercícios cada
// ==========================================


// ==========================================
// LISTA DE EXERCÍCIOS
// ==========================================

const atividades = {

    adicao: {
        titulo: "➕ Adição",

        perguntas: [
            { texto: "2 + 3 = ?", resposta: 5 },
            { texto: "4 + 5 = ?", resposta: 9 },
            { texto: "6 + 3 = ?", resposta: 9 },
            { texto: "7 + 8 = ?", resposta: 15 },
            { texto: "12 + 5 = ?", resposta: 17 },
            { texto: "14 + 6 = ?", resposta: 20 }
        ]
    },

    subtracao: {
        titulo: "➖ Subtração",

        perguntas: [
            { texto: "8 - 3 = ?", resposta: 5 },
            { texto: "10 - 4 = ?", resposta: 6 },
            { texto: "13 - 5 = ?", resposta: 8 },
            { texto: "15 - 7 = ?", resposta: 8 },
            { texto: "18 - 9 = ?", resposta: 9 },
            { texto: "20 - 6 = ?", resposta: 14 }
        ]
    },

    multiplicacao: {
        titulo: "✖️ Multiplicação",

        perguntas: [
            { texto: "2 × 2 = ?", resposta: 4 },
            { texto: "2 × 4 = ?", resposta: 8 },
            { texto: "3 × 3 = ?", resposta: 9 },
            { texto: "4 × 3 = ?", resposta: 12 },
            { texto: "5 × 4 = ?", resposta: 20 },
            { texto: "6 × 3 = ?", resposta: 18 }
        ]
    },

    divisao: {
        titulo: "➗ Divisão",

        perguntas: [
            { texto: "6 ÷ 2 = ?", resposta: 3 },
            { texto: "8 ÷ 2 = ?", resposta: 4 },
            { texto: "9 ÷ 3 = ?", resposta: 3 },
            { texto: "12 ÷ 3 = ?", resposta: 4 },
            { texto: "15 ÷ 5 = ?", resposta: 3 },
            { texto: "20 ÷ 4 = ?", resposta: 5 }
        ]
    }

};


// ==========================================
// ELEMENTOS DA PÁGINA
// ==========================================

const telaInicial = document.getElementById("telaInicial");
const telaAtividade = document.getElementById("telaAtividade");

const tituloOperacao = document.getElementById("tituloOperacao");
const numeroExercicio = document.getElementById("numeroExercicio");
const perguntaMatematica = document.getElementById("perguntaMatematica");

const resposta = document.getElementById("resposta");
const rotuloResposta = document.getElementById("rotuloResposta");

const botaoConferir = document.getElementById("botaoConferir");
const botaoProximo = document.getElementById("botaoProximo");
const botaoVoltar = document.getElementById("botaoVoltar");

const mensagemResultado = document.getElementById("mensagemResultado");
const progresso = document.getElementById("progresso");

const seletorVoz = document.getElementById("seletorVoz");
const botaoTestarVoz = document.getElementById("botaoTestarVoz");
const avisoVoz = document.getElementById("avisoVoz");


// ==========================================
// CONTROLE DAS ATIVIDADES
// ==========================================

let operacaoAtual = "";
let indiceAtual = 0;
let acertou = false;


// ==========================================
// VOZ AUTOMÁTICA DO COMPUTADOR
// ==========================================

let vozesDisponiveis = [];

function carregarVozes() {

    if (!("speechSynthesis" in window)) {
        avisoVoz.textContent =
            "Seu navegador não oferece leitura automática de voz.";

        seletorVoz.disabled = true;
        botaoTestarVoz.disabled = true;
        return;
    }

    vozesDisponiveis = window.speechSynthesis.getVoices();

    if (vozesDisponiveis.length === 0) {
        avisoVoz.textContent =
            "Aguardando as vozes do computador...";
        return;
    }

    const escolhaAnterior = seletorVoz.value;

    seletorVoz.innerHTML = "";

    const opcaoPadrao = document.createElement("option");
    opcaoPadrao.value = "";
    opcaoPadrao.textContent = "Voz padrão do computador";

    seletorVoz.appendChild(opcaoPadrao);

    // Dar preferência às vozes em português
    let vozesPortugues = vozesDisponiveis
        .map((voz, indice) => ({ voz, indice }))
        .filter(item => item.voz.lang.toLowerCase().startsWith("pt"));

    // Se não houver português, mostrar as demais vozes
    const listaExibida = vozesPortugues.length > 0
        ? vozesPortugues
        : vozesDisponiveis.map((voz, indice) => ({ voz, indice }));

    listaExibida.forEach(item => {

        const opcao = document.createElement("option");

        opcao.value = item.indice;

        opcao.textContent =
            item.voz.name + " (" + item.voz.lang + ")";

        seletorVoz.appendChild(opcao);

    });

    // Tenta localizar uma voz com nome geralmente associado
    // a vozes masculinas. Isso depende dos nomes fornecidos
    // pelo Windows e pelo navegador.
    const vozMasculina = listaExibida.find(item => {

        const nome = item.voz.name.toLowerCase();

        return /male|mascul|antonio|daniel|ricardo|lucas|felipe|thiago|bruno/.test(nome);

    });

    // Mantém a escolha anterior, se ela ainda existir.
    const escolhaExiste = listaExibida.some(
        item => String(item.indice) === escolhaAnterior
    );

    if (escolhaExiste) {

        seletorVoz.value = escolhaAnterior;

    } else if (vozMasculina) {

        seletorVoz.value = String(vozMasculina.indice);

    } else if (vozesPortugues.length > 0) {

        seletorVoz.value = String(vozesPortugues[0].indice);

    }

    avisoVoz.textContent =
        "Escolha uma voz na lista e clique em Testar voz.";

}


// Carrega as vozes disponíveis
if ("speechSynthesis" in window) {

    carregarVozes();

    window.speechSynthesis.onvoiceschanged = carregarVozes;

}


// ==========================================
// FUNÇÃO PARA FALAR
// ==========================================

function falar(texto) {

    if (!("speechSynthesis" in window)) {

        avisoVoz.textContent =
            "A leitura de voz não está disponível neste navegador.";

        return;

    }

    const fala = new SpeechSynthesisUtterance(texto);

    fala.lang = "pt-BR";
    fala.rate = 0.90;
    fala.pitch = 1;

    const indiceEscolhido = seletorVoz.value;

    if (indiceEscolhido !== "") {

        const voz = vozesDisponiveis[Number(indiceEscolhido)];

        if (voz) {
            fala.voice = voz;
        }

    }

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(fala);

}


// ==========================================
// TESTAR A VOZ
// ==========================================

botaoTestarVoz.addEventListener("click", function () {

    falar(
        "Olá! Vamos aprender matemática juntos? Estou muito feliz com você!"
    );

});


// ==========================================
// ESCOLHER UMA OPERAÇÃO
// ==========================================

const botoesOperacoes = document.querySelectorAll(".operacao");

botoesOperacoes.forEach(function (botao) {

    botao.addEventListener("click", function () {

        const operacao = botao.dataset.operacao;

        iniciarAtividade(operacao);

    });

});


// ==========================================
// INICIAR ATIVIDADE
// ==========================================

function iniciarAtividade(operacao) {

    operacaoAtual = operacao;
    indiceAtual = 0;

    telaInicial.hidden = true;
    telaAtividade.hidden = false;

    tituloOperacao.textContent =
        atividades[operacaoAtual].titulo;

    botaoVoltar.textContent = "Voltar às atividades";

    mostrarExercicio();

}


// ==========================================
// MOSTRAR EXERCÍCIO
// ==========================================

function mostrarExercicio() {

    const lista = atividades[operacaoAtual].perguntas;

    const exercicio = lista[indiceAtual];

    numeroExercicio.textContent =
        "Exercício " + (indiceAtual + 1) + " de 6";

    perguntaMatematica.textContent = exercicio.texto;

    progresso.value = indiceAtual + 1;

    resposta.value = "";
    resposta.disabled = false;
    resposta.hidden = false;

    rotuloResposta.hidden = false;

    mensagemResultado.textContent = "";
    mensagemResultado.className = "";

    botaoConferir.hidden = false;
    botaoConferir.disabled = false;

    botaoProximo.hidden = true;

    acertou = false;

    resposta.focus();

}


// ==========================================
// CONFERIR RESPOSTA
// ==========================================

botaoConferir.addEventListener("click", conferirResposta);

function conferirResposta() {

    const valorDigitado = resposta.value.trim();

    if (valorDigitado === "") {

        mensagemResultado.textContent =
            "Digite uma resposta primeiro. 😊";

        mensagemResultado.className = "incorreto";

        resposta.focus();

        return;

    }

    if (acertou) {
        return;
    }

    const numeroDigitado = Number(valorDigitado);

    const exercicio =
        atividades[operacaoAtual].perguntas[indiceAtual];

    if (numeroDigitado === exercicio.resposta) {

        acertou = true;

        mensagemResultado.textContent =
            "🎉 Muito bem! Você acertou!";

        mensagemResultado.className = "correto";

        resposta.disabled = true;

        botaoConferir.disabled = true;

        // Fala a mensagem de incentivo
        falar(
            "Parabéns! Você é uma criança muito especial e amada. Vamos continuar."
        );

        if (indiceAtual === 5) {

            botaoProximo.textContent =
                "Concluir atividade 🏆";

        } else {

            botaoProximo.textContent =
                "Próximo exercício ➡️";

        }

        botaoProximo.hidden = false;

    } else {

        mensagemResultado.textContent =
            "Tudo bem! Vamos tentar novamente. Você consegue! 💛";

        mensagemResultado.className = "incorreto";

        falar("Tudo bem! Vamos tentar novamente. Você consegue!");

        resposta.focus();
        resposta.select();

    }

}


// ==========================================
// PRÓXIMO EXERCÍCIO
// ==========================================

botaoProximo.addEventListener("click", function () {

    if (!acertou) {
        return;
    }

    if (indiceAtual < 5) {

        indiceAtual++;

        mostrarExercicio();

    } else {

        finalizarAtividade();

    }

});


// ==========================================
// FINALIZAR ATIVIDADE
// ==========================================

function finalizarAtividade() {

    perguntaMatematica.textContent =
        "🏆 Você conseguiu completar os seis exercícios!";

    numeroExercicio.textContent =
        "Atividade concluída!";

    progresso.value = 6;

    resposta.hidden = true;
    rotuloResposta.hidden = true;

    botaoConferir.hidden = true;
    botaoProximo.hidden = true;

    mensagemResultado.textContent =
        "Parabéns! Você terminou essa atividade! 💜";

    mensagemResultado.className = "correto";

    falar(
        "Parabéns! Você é uma criança muito especial e amada. Você concluiu todos os exercícios. Vamos continuar!"
    );

    botaoVoltar.textContent =
        "Escolher outra operação";

}


// ==========================================
// VOLTAR AO MENU
// ==========================================

botaoVoltar.addEventListener("click", function () {

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    telaAtividade.hidden = true;
    telaInicial.hidden = false;

    resposta.hidden = false;
    resposta.disabled = false;

    rotuloResposta.hidden = false;

    botaoConferir.hidden = false;
    botaoConferir.disabled = false;

    botaoProximo.hidden = true;

    mensagemResultado.textContent = "";

});


// ==========================================
// USAR A TECLA ENTER PARA CONFERIR
// ==========================================

resposta.addEventListener("keydown", function (evento) {

    if (evento.key === "Enter" && !botaoConferir.disabled) {

        conferirResposta();

    }

});