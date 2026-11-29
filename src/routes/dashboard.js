var express = require("express");
var router = express.Router();
var tentativaController = require("../controllers/tentativaController");

// A dashboard usa essas rotas para buscar o histórico e os detalhes de uma tentativa.
router.get("/tentativas/:idUsuario", function (req, res) {
    return tentativaController.listar(req, res);
});

router.get("/tentativas/:idUsuario/:id", function (req, res) {
    return tentativaController.detalhes(req, res);
});

module.exports = router;
