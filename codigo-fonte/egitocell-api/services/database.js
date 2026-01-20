const mongoose = require('mongoose');
require('dotenv').config();
const uri = process.env.MONGODB_URL || process.env.MONGODB_URI;

async function conectarBanco(){
  await mongoose.connect(uri)
  .then(()=>{})
  .catch((err)=>{throw new Error(err)});
};

module.exports = {
  conectarBanco
};