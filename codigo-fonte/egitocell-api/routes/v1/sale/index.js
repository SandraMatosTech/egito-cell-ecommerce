const express = require('express');
const saleRouter = express.Router();
const { sale } = require('../../../models/sale');
const { product } = require('../../../models/product');
const { finance } = require('../../../models/finance');
const { conectarBanco } = require('../../../services/database');

async function generateRandomString(length) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0-9';
    let result = '';
    const charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
};

saleRouter.post('/registerSale',async (req,res)=>{
    const { products, paymentType, totalValue, saleDate, saleHour } = req.body;
    const randomText = await generateRandomString(10);
    const saleId = `SALE${randomText}`;
    let totalProductsQuantity = 0;
    totalProductsQuantity = parseInt(totalProductsQuantity);
    for(let i = 0; i < products.length; i++){
        let productQuantity = products[i].quantity;
        productQuantity = parseInt(productQuantity);
        totalProductsQuantity = totalProductsQuantity + productQuantity;
    };
    let profitValue = 0;
    for(let i = 0; i < products.length; i++){
        let productQuantity = products[i].quantity;
        productQuantity = parseInt(productQuantity);
        let productSoldValue = products[i].unitValue;
        productSoldValue = parseInt(productSoldValue);
        await conectarBanco();
        const productFound = await product.findOne({productName: products[i].productName});
        const profit = productSoldValue - productFound.basePrice;
        profitValue = profitValue + (profit * productQuantity);
    };
    const newSale = new sale({
        saleId,
        products,
        totalProductsQuantity,
        paymentType,
        totalValue,
        saleDate,
        saleHour,
        profitValue
    });
    await sale.insertOne(newSale)
    .then(()=>{
        res.status(201);
        res.json({message: "Sale registered!",saleId})
    }) 
    .catch(()=>{
        res.status(500);
        res.json({message: "An error occurred!",profitValue});
    });
    for(let i = 0; i < products.length; i++){
        await conectarBanco();
        const productFound = await product.findOne({productName: products[i].productName});
        const newQuantity = productFound.quantity - products[i].quantity;
        await product.findOneAndUpdate({productName: products[i].productName},{quantity: newQuantity});
    }
    let month = saleDate.split('-');
    let year = month[0];
    month = month[1];
    if(month < 10){
        month = month[1];
    };
    await conectarBanco();
    let financeFound = await finance.findOne({month,year});
    if(!financeFound){
        const newFinance = new finance({
            creditQuantity: 0,
            pixQuantity: 0,
            moneyQuantity: 0,
            year: year,
            month: month,
            debitQuantity: 0,
            productsSold: 0,
            totalProfit: 0,
            totalSold: 0
        });
        await finance.insertOne(newFinance);
        financeFound = await finance.findOne({month,year});
    };
    const newProductsSold = financeFound.productsSold + totalProductsQuantity;
    const newTotalSold = financeFound.totalSold + totalValue;
    const newTotalProfit = financeFound.totalProfit + profitValue;
    let newPixQuantity = financeFound.pixQuantity;
    let newCreditQuantity = financeFound.creditQuantity;
    let newDebitQuantity = financeFound.debitQuantity;
    let newMoneyQuantity = financeFound.moneyQuantity;
    if(paymentType === "Pix"){
        newPixQuantity = financeFound.pixQuantity + 1;
    }else if(paymentType === "Crédito"){
        newCreditQuantity = financeFound.creditQuantity + 1;
    }else if(paymentType === "Débito"){
        newDebitQuantity = financeFound.debitQuantity + 1;
    }else{
        newMoneyQuantity = financeFound.moneyQuantity + 1;
    };
    await conectarBanco();
    await finance.findOneAndUpdate({month,year},{productsSold : newProductsSold, totalSold : newTotalSold, totalProfit : newTotalProfit, pixQuantity : newPixQuantity, creditQuantity : newCreditQuantity, debitQuantity : newDebitQuantity, moneyQuantity : newMoneyQuantity});
});

saleRouter.get('/allSales',async (req,res)=>{
    await sale.find({})
    .then((sales)=>{
        if(sales.length == 0){
            res.status(404);
            res.json({message: "None sales were found!"});
        }else{
            res.status(200);
            res.json({sales});
        };
    })
    .catch((err)=>{
        res.status(500)
        res.json({message:"An error occurred!",err});
    });
});

module.exports = {
    saleRouter
};