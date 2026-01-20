const v1Router = require('express').Router();
const { userRouter } = require('./user/index.js');
const { authRouter } = require('./auth/index.js');
const { productRouter } = require('./product/index.js');
const { categoryRouter } = require('./category/index.js');
const { saleRouter } = require('./sale/index.js');
const { financeRouter } = require('./finance/index.js');

v1Router.use('/user',userRouter);
v1Router.use('/auth',authRouter);
v1Router.use('/product',productRouter);
v1Router.use('/category',categoryRouter);
v1Router.use('/sale',saleRouter);
v1Router.use('/finance',financeRouter);


module.exports = {
    v1Router
};