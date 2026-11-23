var express = require("express");
var router = express.Router();
var tentativaController = require("../controllers/tentativaController");
var identificarUsuario = require("./identificarUsuario");

router.get("/tentativas", identificarUsuario, function (req, res) {
    return tentativaController.listar(req, res);
});

router.get("/tentativas/:id", identificarUsuario, function (req, res) {
    return tentativaController.detalhes(req, res);
});

module.exports = router;
