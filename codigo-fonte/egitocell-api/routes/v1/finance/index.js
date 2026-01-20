const express = require('express');
const financeRouter = express.Router();
const { finance } = require('../../../models/finance');
const { conectarBanco } = require('../../../services/database');

financeRouter.get('/all/:month/:year',async (req,res)=>{
    const { year,month } = req.params; 
    await conectarBanco();
    await finance.find({year,month})
    .then((finances)=>{
        if(finances.length == 0){
            res.status(404);
            res.json({message: "None sales were found!"});
        }else{
            res.status(200);
            res.json({finances});
        };
    })
    .catch((err)=>{
        res.status(500)
        res.json({message:"An error occurred!",err});
    });
});

financeRouter.get('/all',async (req,res)=>{
    await conectarBanco();
    await finance.find({})
    .then((finances)=>{
        if(finances.length == 0){
            res.status(404);
            res.json({message: "None sales were found!"});
        }else{
            res.status(200);
            res.json({finances});
        };
    })
    .catch((err)=>{
        res.status(500)
        res.json({message:"An error occurred!",err});
    });
});

module.exports = {
    financeRouter
};