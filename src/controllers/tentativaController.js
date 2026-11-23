var perguntaModel = require("../models/perguntaModel");
var tentativaModel = require("../models/tentativaModel");

async function iniciar(req, res) {
    try {
        var perguntas = await perguntaModel.listar();
        var niveis = ["Fácil", "Médio", "Difícil", "Especialista"];
        if (perguntas.length !== 20 || niveis.some(nivel => perguntas.filter(p => p.dificuldade === nivel).length !== 5)) {
            return res.status(503).json({ mensagem: "As 20 perguntas do quiz ainda não estão disponíveis." });
        }
        var tentativa = await tentativaModel.criar(req.idUsuario);
        res.json({ id: tentativa.insertId, perguntas: perguntas });
    } catch (erro) {
        console.error("Erro ao iniciar quiz:", erro.message);
        res.status(500).json({ mensagem: "Não foi possível iniciar o quiz." });
    }
}

async function responder(req, res) {
    var id = Number(req.body.idPergunta);
    var alternativa = req.body.alternativa;
    if (!Number.isSafeInteger(id) || id < 1 || !["A", "B", "C", "D"].includes(alternativa)) {
        return res.status(400).json({ mensagem: "Resposta inválida ou questão fora de ordem." });
    }
    try {
        var resultado = await perguntaModel.verificar(id, alternativa);
        if (!resultado.length) return res.status(404).json({ mensagem: "Pergunta não encontrada." });
        res.json({ acertou: Boolean(resultado[0].acertou) });
    } catch (erro) {
        console.error("Erro ao verificar resposta:", erro.message);
        res.status(500).json({ mensagem: "Não foi possível verificar a resposta." });
    }
}

async function finalizar(req, res) {
    var idTentativa = Number(req.body.idTentativa);
    var respostas = req.body.respostas;
    if (!Number.isSafeInteger(idTentativa) || idTentativa < 1 || !Array.isArray(respostas) || respostas.length !== 20) {
        return res.status(400).json({ mensagem: "Responda a todas as questões antes de finalizar." });
    }
    try {
        var perguntas = await perguntaModel.listar();
        if (perguntas.length !== 20 || respostas.some((resposta, indice) =>
            !resposta || resposta.idPergunta !== perguntas[indice].id || !["A", "B", "C", "D"].includes(resposta.alternativa))) {
            return res.status(400).json({ mensagem: "Respostas inválidas ou questões fora de ordem." });
        }
        var id = await tentativaModel.finalizar(req.idUsuario, idTentativa, respostas);
        res.json({ id: id });
    } catch (erro) {
        console.error("Erro ao salvar tentativa:", erro.message);
        res.status(500).json({ mensagem: "Não foi possível salvar a tentativa. Tente novamente." });
    }
}

async function listar(req, res) {
    try {
        res.json(await tentativaModel.listar(req.idUsuario));
    } catch (erro) {
        console.error("Erro ao listar tentativas:", erro.message);
        res.status(500).json({ mensagem: "Não foi possível carregar o histórico." });
    }
}

async function detalhes(req, res) {
    var id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({ mensagem: "Tentativa inválida." });
    try {
        var respostas = await tentativaModel.detalhes(req.idUsuario, id);
        if (!respostas.length) return res.status(404).json({ mensagem: "Tentativa não encontrada." });
        res.json({ id: id, respostas: respostas });
    } catch (erro) {
        console.error("Erro ao buscar tentativa:", erro.message);
        res.status(500).json({ mensagem: "Não foi possível carregar a tentativa." });
    }
}

module.exports = { iniciar, responder, finalizar, listar, detalhes };
