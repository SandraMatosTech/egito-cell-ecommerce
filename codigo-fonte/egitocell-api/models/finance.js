const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const financeSchema = new Schema({
    month: {type: Number},
    productsSold: {type: Number, required: true},
    totalSold: {type: Number, required: true},
    totalProfit: {type: Number, required: true},
    pixQuantity: {type: Number, required: true},
    creditQuantity: {type: Number, required: true},
    debitQuantity: {type: Number, required: true},
    moneyQuantity: {type: Number, required: true},
    year: {type: Number, required: true}
},{versionKey: false});


const finance = mongoose.model("Finance",financeSchema);


module.exports = {
    finance
};