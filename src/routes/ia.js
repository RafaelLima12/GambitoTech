var express = require("express");
var router = express.Router();

var iaController = require("../controllers/iaController");

router.post("/analisar", function (req, res){
    iaController.analisar(req, res);
});

module.exports = router;