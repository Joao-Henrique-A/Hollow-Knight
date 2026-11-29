var express = require("express");
var router = express.Router();
var tentativaController = require("../controllers/tentativaController");

router.post("/iniciar/:idUsuario", function (req, res) {
    return tentativaController.iniciar(req, res);
});

router.post("/finalizar/:idUsuario", function (req, res) {
    return tentativaController.finalizar(req, res);
});

module.exports = router;
