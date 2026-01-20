const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const saleSchema = new Schema({
    saleId: {type: String, unique: true, required: true},
    products: {type: Array, fields: [
        {productName: {type: String, required: true}},
        {quantity: {type: Number, required: true}},
        {unitValue : {type: Number, required: true}}
    ],required: true},
    totalProductsQuantity: {type: Number, required: true},
    paymentType: {type: String, enum: ['Pix','Crédito','Débito','Dinheiro'],required: true},
    totalValue: {type: Number, required: true},
    saleDate: {type: String, required: true},
    saleHour: {type: String, required: true},
    profitValue: {type: Number, required: true}
},{versionKey: false});


const sale = mongoose.model("Sale",saleSchema);


module.exports = {
    sale
};