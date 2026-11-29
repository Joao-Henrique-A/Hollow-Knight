
let perguntas = [
    {
        id: 1, pergunta: "Quais são os três Sonhadores responsáveis por selar o Cavaleiro Vazio?",
        alternativaA: "Lurien, Monomon e Herrah", alternativaB: "Hornet, Quirrel e Zote",
        alternativaC: "Dama Branca, Rei Pálido e Herrah", alternativaD: "Monomon, Grimm e Lurien",
        alternativaCorreta: "A", dificuldade: "Fácil", tema: "Lore", jogo: "Hollow Knight"
    },
    {
        id: 2, pergunta: "Qual personagem está representado na imagem?",
        alternativaA: "Zote", alternativaB: "Quirrel", alternativaC: "Cornifer", alternativaD: "Tiso",
        alternativaCorreta: "B", dificuldade: "Fácil", tema: "Personagens", jogo: "Hollow Knight",
        imagem: "assets/imgs/quirrel.png"
    },
    {
        id: 3, pergunta: "O trecho de áudio apresentado pertence ao confronto contra qual chefe?",
        alternativaA: "Viúva", alternativaB: "Lace", alternativaC: "Besta dos Sinos", alternativaD: "Dançarinos Mecânicos",
        alternativaCorreta: "B", dificuldade: "Fácil", tema: "Trilha Sonora", jogo: "Silksong",
        audio: "assets/audio/lace.mp3"
    },
    {
        id: 4, pergunta: "Qual habilidade permite ao Cavaleiro escalar paredes?",
        alternativaA: "Coração de Cristal", alternativaB: "Asas do Monarca",
        alternativaC: "Garras do Louva-a-Deus", alternativaD: "Manto Sombrio",
        alternativaCorreta: "C", dificuldade: "Fácil", tema: "Exploração", jogo: "Hollow Knight"
    },
    {
        id: 5, pergunta: "Qual personagem está representado na imagem?",
        alternativaA: "Shakra", alternativaB: "Viúva", alternativaC: "Lace", alternativaD: "Mestre da Colmeia",
        alternativaCorreta: "C", dificuldade: "Fácil", tema: "Personagens", jogo: "Silksong",
        imagem: "assets/imgs/lace.png"
    },
    {
        id: 6, pergunta: "Qual é a versão aprimorada do feitiço Espírito Vingativo?",
        alternativaA: "Grito do Abismo", alternativaB: "Alma Sombria",
        alternativaC: "Mergulho Desolador", alternativaD: "Escuridão Descendente",
        alternativaCorreta: "B", dificuldade: "Médio", tema: "Combate", jogo: "Hollow Knight"
    },
    {
        id: 7, pergunta: "O trecho de áudio representa a trilha sonora de qual região de Hallownest?",
        alternativaA: "Jardins da Rainha", alternativaB: "Cidade das Lágrimas",
        alternativaC: "Ermos Fúngicos", alternativaD: "Bacia Antiga",
        alternativaCorreta: "B", dificuldade: "Médio", tema: "Trilha Sonora", jogo: "Hollow Knight",
        audio: "assets/audio/city-of-tears.mp3"
    },
    {
        id: 8, pergunta: "Qual é a principal função da Needolin durante a jornada de Hornet?",
        alternativaA: "Permitir que Hornet voe por curtas distâncias",
        alternativaB: "Tocar melodias que interagem com ecos e mecanismos",
        alternativaC: "Aumentar permanentemente o alcance da agulha",
        alternativaD: "Revelar a localização de todos os mapas",
        alternativaCorreta: "B", dificuldade: "Médio", tema: "Lore", jogo: "Silksong"
    },
    {
        id: 9, pergunta: "Qual chefe é enfrentado nas Docas Profundas?",
        alternativaA: "Lace", alternativaB: "Viúva", alternativaC: "Besta dos Sinos", alternativaD: "Dançarinos Mecânicos",
        alternativaCorreta: "C", dificuldade: "Médio", tema: "Combate", jogo: "Silksong"
    },
    {
        id: 10, pergunta: "Qual é a principal atividade de Shakra em Pharloom?",
        alternativaA: "Vender mapas das regiões", alternativaB: "Forjar ferramentas de combate",
        alternativaC: "Ensinar habilidades de movimento", alternativaD: "Administrar os bancos de rosários",
        alternativaCorreta: "A", dificuldade: "Médio", tema: "Personagens", jogo: "Silksong",
        imagem: "assets/imgs/shakra.png"
    },
    {
        id: 11, pergunta: "Onde o Cavaleiro recebe a primeira metade do amuleto Alma do Rei?",
        alternativaA: "Na Bacia Antiga", alternativaB: "No Palácio Branco",
        alternativaC: "Nos Jardins da Rainha, com a Dama Branca", alternativaD: "No Abismo, após derrotar o Receptáculo Quebrado",
        alternativaCorreta: "C", dificuldade: "Difícil", tema: "Lore", jogo: "Hollow Knight"
    },
    {
        id: 12, pergunta: "Qual chefe precisa ser derrotado para que Hornet obtenha a Needolin?",
        alternativaA: "Lace", alternativaB: "Besta dos Sinos", alternativaC: "Viúva", alternativaD: "Dançarinos Mecânicos",
        alternativaCorreta: "C", dificuldade: "Difícil", tema: "Personagens", jogo: "Silksong"
    },
    {
        id: 13, pergunta: "Qual moeda é utilizada para comprar mapas de Shakra?",
        alternativaA: "Fragmentos de Concha", alternativaB: "Rosários", alternativaC: "Fios de Seda", alternativaD: "Marcas de Caçador",
        alternativaCorreta: "B", dificuldade: "Difícil", tema: "Exploração", jogo: "Silksong"
    },
    {
        id: 14, pergunta: "O trecho de áudio apresentado está associado a qual local de Hallownest?",
        alternativaA: "Caminho do Sofrimento", alternativaB: "Palácio Branco",
        alternativaC: "Bacia Antiga", alternativaD: "Terra do Descanso",
        alternativaCorreta: "B", dificuldade: "Difícil", tema: "Trilha Sonora", jogo: "Hollow Knight",
        audio: "assets/audio/white-palace.mp3"
    },
    {
        id: 15, pergunta: "Qual é o nome da dupla de chefes mecânicos enfrentada em Pharloom?",
        alternativaA: "Irmãs da Agulha", alternativaB: "Dançarinos Mecânicos",
        alternativaC: "Guardas da Cidadela", alternativaD: "Mestres do Sino",
        alternativaCorreta: "B", dificuldade: "Difícil", tema: "Combate", jogo: "Silksong",
        audio: "assets/audio/cogwork-dancers.mp3"
    },
    {
        id: 16, pergunta: "Qual foi a falha central no plano do Rei Pálido ao escolher o Cavaleiro Vazio?",
        alternativaA: "O Cavaleiro Vazio não conseguiu absorver o Vazio",
        alternativaB: "O Cavaleiro Vazio desenvolveu um vínculo emocional com o Rei Pálido",
        alternativaC: "A Dama Branca impediu que o selo fosse concluído",
        alternativaD: "Os três Sonhadores abandonaram o ritual",
        alternativaCorreta: "B", dificuldade: "Especialista", tema: "Lore", jogo: "Hollow Knight"
    },
    {
        id: 17, pergunta: "Qual chefe encerra o Panteão de Hallownest?",
        alternativaA: "Rei Pesadelo Grimm", alternativaB: "Cavaleiro Vazio", alternativaC: "Radiância", alternativaD: "Radiância Absoluta",
        alternativaCorreta: "D", dificuldade: "Especialista", tema: "Combate", jogo: "Hollow Knight"
    },
    {
        id: 18, pergunta: "Qual estrutura precisa ser ativada no Abismo para permitir a travessia pelo mar de Vazio?",
        alternativaA: "O elevador da Bacia Antiga", alternativaB: "O farol",
        alternativaC: "O mecanismo do Palácio Branco", alternativaD: "O portão do Templo do Ovo Negro",
        alternativaCorreta: "B", dificuldade: "Especialista", tema: "Exploração", jogo: "Hollow Knight"
    },
    {
        id: 19, pergunta: "Qual moeda Hornet precisa acumular para adquirir mapas e outros serviços oferecidos por Shakra?",
        alternativaA: "Rosários", alternativaB: "Fragmentos de Concha", alternativaC: "Fios de Seda", alternativaD: "Marcas de Caçador",
        alternativaCorreta: "A", dificuldade: "Especialista", tema: "Exploração", jogo: "Silksong"
    },
    {
        id: 20, pergunta: "O trecho de áudio apresentado pertence à batalha final contra qual chefe?",
        alternativaA: "Lace", alternativaB: "Viúva", alternativaC: "Besta dos Sinos", alternativaD: "Lost Lace",
        alternativaCorreta: "D", dificuldade: "Especialista", tema: "Trilha Sonora", jogo: "Silksong",
        audio: "assets/audio/lost-lace.mp3"
    }
];
let indice = 0;
let certas = 0;
let erradas = 0;
let idTentativa = null;
let respostas = [];

const telaInicial = document.getElementById("telaInicial");
const pontuacao = document.getElementById("pontuacao");
const jogo = document.getElementById("jogo");
const iniciar = document.getElementById("btnIniciarQuiz");
const submeter = document.getElementById("btnSubmeter");
const proxima = document.getElementById("btnProx");
const feedback = document.getElementById("feedbackResposta");
const mensagemInicial = document.getElementById("mensagemInicial");
const opcoes = Array.from(document.querySelectorAll('input[name="option"]'));
const audio = document.getElementById("audioQuestao");

function enviar(url, dados) {
    return fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados || {})
    }).then(function (resposta) {
        return resposta.json().then(function (resultado) {
            if (!resposta.ok) throw new Error(resultado.mensagem || "Não foi possível concluir a operação.");
            return resultado;
        });
    });
}

function mostrarPergunta() {
    const pergunta = perguntas[indice];
    document.getElementById("spanNumeroDaQuestaoAtual").textContent = indice + 1;
    document.getElementById("qtdQuestoes").textContent = perguntas.length;
    document.getElementById("spanQuestaoExibida").textContent = pergunta.pergunta;
    document.getElementById("jogoQuestao").textContent = pergunta.jogo;
    document.getElementById("dificuldadeQuestao").textContent = pergunta.dificuldade;
    document.getElementById("temaQuestao").textContent = pergunta.tema;
    document.getElementById("etiquetaDificuldade").dataset.dificuldade = pergunta.dificuldade;
    jogo.dataset.dificuldade = pergunta.dificuldade;
    document.getElementById("ornamentoQuestao").src = pergunta.jogo === "Silksong"
        ? "./assets/ornamentos/silksong.png" : "./assets/ornamentos/hollow-knight.png";
    document.getElementById("tipoQuestao").textContent = pergunta.imagem && pergunta.audio ? "Imagem e áudio"
        : pergunta.imagem ? "Imagem" : pergunta.audio ? "Áudio" : "Texto";

    const midia = document.getElementById("midiaQuestao");
    const imagem = document.getElementById("imagemQuestao");
    const painelAudio = document.getElementById("painelAudio");
    midia.hidden = !pergunta.imagem && !pergunta.audio;
    imagem.hidden = !pergunta.imagem;
    imagem.alt = pergunta.imagem ? "Imagem da questão" : "";
    if (pergunta.imagem) imagem.src = pergunta.imagem;
    else imagem.removeAttribute("src");
    audio.pause();
    painelAudio.hidden = !pergunta.audio;
    if (pergunta.audio) audio.src = pergunta.audio;
    else audio.removeAttribute("src");
    audio.load();

    opcoes.forEach(opcao => {
        opcao.checked = false;
        opcao.disabled = false;
        opcao.labels[0].textContent = pergunta["alternativa" + opcao.value];
        opcao.labels[0].classList.remove("text-success-with-bg", "text-danger-with-bg");
    });
    feedback.hidden = true;
    submeter.disabled = false;
    proxima.disabled = true;
    proxima.textContent = indice === perguntas.length - 1 ? "Finalizar quiz" : "Próxima questão";
}

iniciar.addEventListener("click", function () {
    iniciar.disabled = true;
    mensagemInicial.textContent = "Iniciando quiz...";
    let idUsuario = localStorage.getItem("idUsuario");
    enviar("/quiz/iniciar/" + encodeURIComponent(idUsuario))
        .then(function (resultado) {
            idTentativa = resultado.id;
            respostas = [];
            indice = 0;
            certas = 0;
            erradas = 0;
            telaInicial.hidden = true;
            pontuacao.hidden = false;
            jogo.hidden = false;
            mostrarPergunta();
        })
        .catch(function (erro) {
            mensagemInicial.textContent = erro.message;
            iniciar.disabled = false;
        });
});

submeter.addEventListener("click", function () {
    const escolhida = opcoes.find(opcao => opcao.checked);
    if (!escolhida) {
        feedback.className = "feedback-resposta feedback-incorreto";
        feedback.textContent = "Escolha uma alternativa antes de responder.";
        feedback.hidden = false;
        return;
    }
    submeter.disabled = true;
    opcoes.forEach(opcao => { opcao.disabled = true; });
    let perguntaAtual = perguntas[indice];
    let acertou = escolhida.value === perguntaAtual.alternativaCorreta;
    respostas.push({ pergunta: perguntaAtual, alternativa: escolhida.value });
    escolhida.labels[0].classList.add(acertou ? "text-success-with-bg" : "text-danger-with-bg");
    if (acertou) certas++;
    else erradas++;
    document.getElementById("spanCertas").textContent = certas;
    document.getElementById("spanErradas").textContent = erradas;
    feedback.className = "feedback-resposta " + (acertou ? "feedback-correto" : "feedback-incorreto");
    feedback.textContent = acertou ? "Resposta correta! Muito bem." : "Resposta incorreta. Continue sua jornada!";
    feedback.hidden = false;
    proxima.disabled = false;
});

proxima.addEventListener("click", function () {
    if (indice < perguntas.length - 1) {
        indice++;
        mostrarPergunta();
        return;
    }
    proxima.disabled = true;
    audio.pause();
    feedback.className = "feedback-resposta";
    feedback.textContent = "Salvando sua tentativa...";
    feedback.hidden = false;
    let idUsuario = localStorage.getItem("idUsuario");
    enviar("/quiz/finalizar/" + encodeURIComponent(idUsuario), { idTentativa: idTentativa, respostas: respostas })
        .then(function (resultado) {
            window.location.href = "dashboard/dashboard.html?tentativa=" + encodeURIComponent(resultado.id);
        })
        .catch(function (erro) {
            feedback.className = "feedback-resposta feedback-incorreto";
            feedback.textContent = erro.message + " Seus resultados ainda não foram confirmados; tente finalizar novamente.";
            proxima.disabled = false;
        });
});
