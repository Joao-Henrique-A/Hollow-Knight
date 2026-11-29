var database = require("../database/config");

function criar(idUsuario) {
    // Cria uma tentativa vinculada ao usuário antes de começar o quiz.
    var instrucaoSql = "INSERT INTO tentativas (id_usuario) VALUES (?)";
    return database.executar(instrucaoSql, [idUsuario]);
}

function finalizar(idUsuario, idTentativa, respostas) {
    // A transação mantém todas as gravações juntas: ou salva tudo, ou desfaz tudo.
    return database.conectar().then(function (conexao) {
        return conexao.beginTransaction()
            .then(function () {
                // Verifica a tentativa do usuário e bloqueia sua linha durante a gravação.
                var instrucaoSql = "SELECT id, data_fim FROM tentativas WHERE id = ? AND id_usuario = ? FOR UPDATE";
                return conexao.execute(instrucaoSql, [idTentativa, idUsuario]);
            })
            .then(function (resultado) {
                var tentativas = resultado[0];
                if (!tentativas.length) throw new Error("Tentativa não encontrada.");

                // Uma repetição após a confirmação não grava as respostas novamente.
                if (tentativas[0].data_fim) return;

                // Encadeia as gravações para salvar uma resposta de cada vez na mesma transação.
                var operacoes = Promise.resolve();
                respostas.forEach(function (resposta) {
                    operacoes = operacoes.then(function () {
                        var pergunta = resposta.pergunta;
                        // Guarda uma cópia da questão para preservar os dados desta tentativa no histórico.
                        var instrucaoSql = `INSERT INTO perguntas
                            (enunciado, alternativa_a, alternativa_b, alternativa_c, alternativa_d,
                             resposta_correta, nivel, assunto, jogo, imagem, audio)
                            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
                        return conexao.execute(instrucaoSql, [pergunta.pergunta, pergunta.alternativaA,
                            pergunta.alternativaB, pergunta.alternativaC, pergunta.alternativaD,
                            pergunta.alternativaCorreta, pergunta.dificuldade, pergunta.tema, pergunta.jogo,
                            pergunta.imagem || null, pergunta.audio || null])
                            .then(function (resultadoPergunta) {
                                // Usa o ID da cópia para relacionar a resposta à pergunta salva.
                                var idPergunta = resultadoPergunta[0].insertId;
                                var acertou = resposta.alternativa === pergunta.alternativaCorreta ? 1 : 0;
                                var instrucaoResposta = `INSERT INTO respostas_usuario
                                    (id_tentativa, id_pergunta, resposta_escolhida, acertou) VALUES (?, ?, ?, ?)`;
                                return conexao.execute(instrucaoResposta, [idTentativa, idPergunta, resposta.alternativa, acertou]);
                            });
                    });
                });

                return operacoes
                    .then(function () {
                        // Conta as respostas e os acertos para atualizar a pontuação.
                        var instrucaoSql = "SELECT COUNT(*) AS total, COALESCE(SUM(acertou), 0) AS acertos FROM respostas_usuario WHERE id_tentativa = ?";
                        return conexao.execute(instrucaoSql, [idTentativa]);
                    })
                    .then(function (resultadoTotais) {
                        var totais = resultadoTotais[0][0];
                        var instrucaoSql = `UPDATE tentativas SET data_fim = NOW(), pontuacao = ?, quantidade_acertos = ?, quantidade_erros = ?
                            WHERE id = ? AND id_usuario = ?`;
                        return conexao.execute(instrucaoSql, [totais.acertos, totais.acertos, totais.total - totais.acertos, idTentativa, idUsuario]);
                    });
            })
            // commit confirma as alterações; rollback desfaz a transação em caso de erro.
            .then(function () {
                return conexao.commit().then(function () {
                    return idTentativa;
                });
            })
            .catch(function (erro) {
                return conexao.rollback().then(function () {
                    throw erro;
                });
            })
            .finally(function () {
                // A conexão deve ser fechada tanto no sucesso quanto no erro.
                return conexao.end();
            });
    });
}

function listar(idUsuario) {
    // Retorna apenas tentativas finalizadas do usuário para o histórico.
    var instrucaoSql = `SELECT t.id, t.data_fim, COUNT(r.id) AS total, COALESCE(SUM(r.acertou), 0) AS acertos
         FROM tentativas t JOIN respostas_usuario r ON r.id_tentativa = t.id
         WHERE t.id_usuario = ? AND t.data_fim IS NOT NULL
         GROUP BY t.id, t.data_fim ORDER BY t.data_fim DESC, t.id DESC`;
    return database.executar(instrucaoSql, [idUsuario]);
}

function detalhes(idUsuario, idTentativa) {
    // Junta respostas e perguntas para a dashboard calcular o desempenho por categoria.
    var instrucaoSql = `SELECT p.jogo, p.assunto, p.nivel, r.acertou
         FROM respostas_usuario r
         JOIN tentativas t ON t.id = r.id_tentativa
         JOIN perguntas p ON p.id = r.id_pergunta
         WHERE t.id_usuario = ? AND t.id = ? AND t.data_fim IS NOT NULL`;
    return database.executar(instrucaoSql, [idUsuario, idTentativa]);
}

module.exports = {
    criar,
    finalizar,
    listar,
    detalhes
};
