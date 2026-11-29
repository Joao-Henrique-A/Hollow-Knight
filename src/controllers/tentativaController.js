var tentativaModel = require("../models/tentativaModel");

function iniciar(req, res) {
    // req.params recebe o ID presente na URL da rota.
    var idUsuario = Number(req.params.idUsuario);
    tentativaModel.criar(idUsuario)
        .then(function (tentativa) {
            res.json({ id: tentativa.insertId });
        })
        .catch(function (erro) {
            console.log("Erro ao iniciar quiz:", erro.message);
            res.status(500).json({ mensagem: "Não foi possível iniciar o quiz." });
        });
}

function textoValido(texto, limite) {
    return typeof texto === "string" && texto.trim().length > 0 && texto.length <= limite;
}

function finalizar(req, res) {
    var idUsuario = Number(req.params.idUsuario);
    // req.body contém a tentativa e as respostas enviadas pela página do quiz.
    var idTentativa = Number(req.body.idTentativa);
    var respostas = req.body.respostas;

    if (!Number.isSafeInteger(idTentativa) || idTentativa < 1 || !Array.isArray(respostas) || respostas.length !== 20) {
        return res.status(400).json({ mensagem: "Responda a todas as questões antes de finalizar." });
    }

    // Verifica se as 20 perguntas estão em ordem, com cinco questões por nível.
    var niveis = ["Fácil", "Médio", "Difícil", "Especialista"];
    var alternativas = ["A", "B", "C", "D"];
    var respostaInvalida = respostas.some(function (resposta, indice) {
        if (!resposta || !resposta.pergunta) return true;
        var pergunta = resposta.pergunta;
        return pergunta.id !== indice + 1 || pergunta.dificuldade !== niveis[Math.floor(indice / 5)] ||
            !alternativas.includes(resposta.alternativa) || !alternativas.includes(pergunta.alternativaCorreta) ||
            !textoValido(pergunta.pergunta, 65535) || !textoValido(pergunta.alternativaA, 255) ||
            !textoValido(pergunta.alternativaB, 255) || !textoValido(pergunta.alternativaC, 255) ||
            !textoValido(pergunta.alternativaD, 255) || !textoValido(pergunta.tema, 50) ||
            !textoValido(pergunta.jogo, 30) ||
            (pergunta.imagem != null && !textoValido(pergunta.imagem, 255)) ||
            (pergunta.audio != null && !textoValido(pergunta.audio, 255));
    });

    if (respostaInvalida) {
        return res.status(400).json({ mensagem: "Respostas inválidas ou questões fora de ordem." });
    }

    // O model grava os dados; then responde ao navegador e catch trata erros.
    tentativaModel.finalizar(idUsuario, idTentativa, respostas)
        .then(function (id) {
            res.json({ id: id });
        })
        .catch(function (erro) {
            console.log("Erro ao salvar tentativa:", erro.message);
            res.status(500).json({ mensagem: "Não foi possível salvar a tentativa. Tente novamente." });
        });
}

function listar(req, res) {
    var idUsuario = Number(req.params.idUsuario);
    tentativaModel.listar(idUsuario)
        .then(function (tentativas) {
            res.json(tentativas);
        })
        .catch(function (erro) {
            console.log("Erro ao listar tentativas:", erro.message);
            res.status(500).json({ mensagem: "Não foi possível carregar o histórico." });
        });
}

function detalhes(req, res) {
    var idUsuario = Number(req.params.idUsuario);
    // Além do usuário, a dashboard informa qual tentativa deseja consultar.
    var id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({ mensagem: "Tentativa inválida." });

    tentativaModel.detalhes(idUsuario, id)
        .then(function (respostas) {
            if (!respostas.length) return res.status(404).json({ mensagem: "Tentativa não encontrada." });
            res.json({ id: id, respostas: respostas });
        })
        .catch(function (erro) {
            console.log("Erro ao buscar tentativa:", erro.message);
            res.status(500).json({ mensagem: "Não foi possível carregar a tentativa." });
        });
}

module.exports = {
    iniciar,
    finalizar,
    listar,
    detalhes
};
