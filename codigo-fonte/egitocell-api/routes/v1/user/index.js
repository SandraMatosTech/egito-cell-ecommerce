const express = require('express');
const bcrypt = require('bcrypt');
const userRouter = express.Router();
const { user } = require('../../../models/user');
const { conectarBanco } = require('../../../services/database');

userRouter.post('/register', async (req,res)=>{
    const { email, password, name } = req.body;
    const newPassword = await bcrypt.hash(password,10);
    await conectarBanco();
    await user.insertOne({
        email,
        password: newPassword,
        name
    })
    .then(()=>{
        res.status(201);
        res.json({"message": "User created!"});
    })
    .catch(()=>{
        res.status(400);
        res.json({"message": "An error occurred!"});
    });
});


module.exports = {
    userRouter
};