const {model} = require("mongoose");

const {AnnmessSchema} = require("../schemas/AnnmessSchema");

const AnnmessModel = new model("Annmess", AnnmessSchema );

module.exports = {AnnmessModel};