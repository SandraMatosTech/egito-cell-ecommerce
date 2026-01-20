const authRouter = require('express').Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { user } = require('../../../models/user');
const { conectarBanco } = require('../../../services/database');

authRouter.post('/',async (req,res)=>{
    const { email, password } = req.body;
    await conectarBanco();
    await user.findOne({email})
    .then(async (user)=>{
        if(!user){
            res.status(400);
            res.json({"message": "An error occurred!"});
        }else{
            await bcrypt.compare(password,user.password)
            .then((result)=>{
                if(result){
                    const token = jwt.sign({email},'mumia',{expiresIn: '2h'})
                    res.status(200);
                    res.json({"message": "Authenticated!",token});
                }else{
                    res.status(401);
                    res.json({"message": "Unauthorized!"});
                };
            })
            .catch(()=>{
                res.status(400);
                res.json({"message": "An error occurred!"});
            });
            
        };
    });
});

authRouter.get('/checkToken',async (req,res)=>{
    const { token } = req.headers;
    await jwt.verify(token,'mumia',(err,decoded)=>{
        if(err){
            res.status(500);
            res.json({"message": "An error occured!"});
        }else{
            res.status(200);
            res.json({"message": "Checked!"});
        };
    });
    
});

module.exports = {
    authRouter
};