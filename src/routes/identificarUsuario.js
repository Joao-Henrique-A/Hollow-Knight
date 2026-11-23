module.exports = function (req, res, next) {
    var id = Number(req.get("X-Usuario-Id"));
    if (!Number.isSafeInteger(id) || id < 1) {
        return res.status(401).json({ mensagem: "Faça login para continuar." });
    }
    req.idUsuario = id;
    next();
};
