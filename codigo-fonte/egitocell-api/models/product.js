const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const productSchema = new Schema({
    productName: {type: String, unique: true, required: true, max: 100},
    basePrice: {type: Number, required: true},
    quantity: {type: Number},
    category: {type: String, required: true},
    image: {type: String, required: true}
},{versionKey: false});

const product = mongoose.model("Product",productSchema);


module.exports = {
    product
};