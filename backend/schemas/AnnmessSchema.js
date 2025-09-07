const {Schema} = require("mongoose");

const AnnmessSchema = new Schema({

      date:String,
    time: String,
    msg:String,
   
});


module.exports = {AnnmessSchema};