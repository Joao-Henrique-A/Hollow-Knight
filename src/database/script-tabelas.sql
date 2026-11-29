-- Execute este script apenas para criar um banco novo.
CREATE DATABASE HollowQuiz;
USE HollowQuiz;

CREATE TABLE usuario (
    idUsuario INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(45) NOT NULL,
    email VARCHAR(30) NOT NULL,
    senha VARCHAR(20) NOT NULL
);

-- As perguntas são definidas em public/js/quiz.js. Esta tabela guarda uma
-- cópia das questões respondidas para manter o histórico de cada tentativa.
CREATE TABLE perguntas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    enunciado TEXT NOT NULL,
    alternativa_a VARCHAR(255) NOT NULL,
    alternativa_b VARCHAR(255) NOT NULL,
    alternativa_c VARCHAR(255) NOT NULL,
    alternativa_d VARCHAR(255) NOT NULL,
    resposta_correta CHAR(1) NOT NULL,
    nivel VARCHAR(30) NOT NULL,
    assunto VARCHAR(50) NOT NULL,
    jogo VARCHAR(30) NOT NULL,
    imagem VARCHAR(255) DEFAULT NULL,
    audio VARCHAR(255) DEFAULT NULL
);

CREATE TABLE tentativas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT NOT NULL,
    data_inicio DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    data_fim DATETIME,
    pontuacao INT DEFAULT 0,
    quantidade_acertos INT DEFAULT 0,
    quantidade_erros INT DEFAULT 0,

    CONSTRAINT fk_tentativas_usuario
        FOREIGN KEY (id_usuario)
        REFERENCES usuario(idUsuario)
);

CREATE TABLE respostas_usuario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_tentativa INT NOT NULL,
    id_pergunta INT NOT NULL,
    resposta_escolhida CHAR(1) NOT NULL,
    acertou TINYINT NOT NULL,

    CONSTRAINT fk_respostas_tentativa
        FOREIGN KEY (id_tentativa)
        REFERENCES tentativas(id),

    CONSTRAINT fk_respostas_pergunta
        FOREIGN KEY (id_pergunta)
        REFERENCES perguntas(id)
);
