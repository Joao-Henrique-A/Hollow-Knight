let express = require("express");
let router = express.Router();
let perguntaController = require("../controllers/perguntaController");
let tentativaController = require("../controllers/tentativaController");
let identificarUsuario = require("./identificarUsuario");

router.get("/perguntas", function (req, res) {
    perguntaController.listar(req, res);
});

router.post("/iniciar", identificarUsuario, function (req, res) {
    return tentativaController.iniciar(req, res);
});

router.post("/responder", identificarUsuario, function (req, res) {
    return tentativaController.responder(req, res);
});

router.post("/finalizar", identificarUsuario, function (req, res) {
    return tentativaController.finalizar(req, res);
});

module.exports = router;
