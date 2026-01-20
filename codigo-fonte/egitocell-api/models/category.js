const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const categorySchema = new Schema({
    categoryName: {type: String, unique: true, required: true}
},{versionKey: false});

const category = mongoose.model("Category",categorySchema);

module.exports = {
    category
};