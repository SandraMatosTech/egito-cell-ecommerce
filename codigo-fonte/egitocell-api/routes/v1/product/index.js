const express = require('express');
const productRouter = express.Router();
const { product } = require('../../../models/product');
const { conectarBanco } = require('../../../services/database');

/** 
 * @swagger
 * 
 * /api/v1/product/all:
 *   get:
 *     summary: Retorna todos os produtos
 *     tags: [
 *          "Produtos"
 *      ]
 *     parameters:
 *       - in: header
 *         name: access-token
 *         required: true
 *         description: Token de acesso
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Produtos retornados
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   productName:
 *                     type: string
 *                     example: "Produto 1"
 *                   basePrice:
 *                     type: number
 *                     example: "350.55"
 *                   quantity:
 *                      type: integer
 *                      example: "50"
 *                   category: 
 *                      type: string
 *                      example: "Smartphones"
 *                   image:
 *                      type: string
 *                      example: "https://imgur.com/teste.png"
 *       404:
 *         description: Nenhum produto encontrado
 *         content:
 *           application/json:
 *             schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: "Nenhum produto encontrado!"
 *       500:
 *         description: Erro de servidor 
 *         content:
 *           application/json:
 *             schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: "Ocorreu um erro no servidor!"
 *      
 */

productRouter.get('/all', async (req, res) => {
    try {
        await conectarBanco();
        const products = await product.find({});
        if (products.length > 0) {
            return res.status(200).json({ products });
        } else {
            return res.status(404).json({ message: "Nenhum produto encontrado!" });
        }
    } catch (err) {
        return res.status(500).json({ message: `Erro: ${err.message}` });
    }
}); 

/** 
 * @swagger
 * /api/v1/product/:category/all:
 *   get:
 *     summary: Retorna todos os produtos da categoria
 *     tags:
 *       - Produtos
 *     parameters:
 *       - in: path
 *         name: category
 *         required: true
 *         description: Nome da categoria
 *         schema:
 *           type: string
 *       - in: header
 *         name: access-token
 *         required: true
 *         description: Token de acesso
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Produtos retornados
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   productName:
 *                     type: string
 *                     example: "Produto 1"
 *                   basePrice:
 *                     type: number
 *                     example: "350.55"
 *                   quantity:
 *                      type: integer
 *                      example: "50"
 *                   category: 
 *                      type: string
 *                      example: "Smartphones"
 *                   image:
 *                      type: string
 *                      example: "https://imgur.com/teste.png"
 *       404:
 *         description: Nenhum produto cadastrado na categoria
 *         content:
 *           application/json:
 *             schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: "Nenhum produto encontrado nesta categoria."
 *       500:
 *         description: Erro de servidor 
 *         content:
 *           application/json:
 *             schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: "Ocorreu um erro no servidor!"
 *                   
 */

productRouter.get('/:category/all', async (req, res) => {
    const { category } = req.params;
    try {
        await conectarBanco();
        const products = await product.find({ category });
        if (products.length > 0) {
            return res.status(200).json({ products });
        } else {
            return res.status(404).json({ message: `Nenhum produto encontrado na categoria ${category}.` });
        }
    } catch (err) {
        return res.status(500).json({ message: `Erro: ${err.message}` });
    }
});

/** 
 * @swagger
 * /api/v1/product/registerProduct:
 *   post:
 *     summary: Cadastra novo produto
 *     tags:
 *       - Produtos
 *     parameters:
 *       - in: header
 *         name: access-token
 *         required: true
 *         description: Token de acesso
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *          application/json:
 *             schema:
 *               type: object
 *               required:
 *                  - productName
 *                  - basePrice
 *                  - quantity
 *                  - category
 *                  - image
 *               properties:
 *                  productName:
 *                    type: string
 *                    example: "Produto 1"
 *                  basePrice:
 *                    type: number
 *                    example: "350.59"
 *                  quantity:
 *                    type: integer
 *                    example: "20"
 *                  category:
 *                    type: string
 *                    example: "Smartphones"
 *                  image:
 *                    type: string
 *                    example: "https://imgur.com"
 *     responses:
 *       201:
 *         description: Produto registrado
 *       400:
 *         description: Dados incorretos
 *       500:
 *         description: Erro de servidor
 */

productRouter.post('/registerProduct', async (req, res) => {
    const { productName, basePrice, quantity, category, image } = req.body;
    if (!productName || !basePrice || !quantity || !category || !image) {
        return res.status(400).json({ message: "Dados incompletos ou inválidos." });
    }

    const newProduct = new product({
        productName,
        basePrice,
        quantity,
        category,
        image
    });

    try {
        await conectarBanco();
        await newProduct.save();
        return res.status(201).json({ message: "Produto registrado!" });
    } catch (err) {
        return res.status(500).json({ message: `Erro ao registrar o produto: ${err.message}` });
    }
});

productRouter.patch('/updateProduct',async (req,res)=>{
    const { productName,newProductName,basePrice,quantity,category, image } = req.body;
    if(!productName || productName.length < 0){
        res.status(400);
        res.json(JSON.stringify({message: 'ProductName required!'}));
    }else{
        await conectarBanco();
        await product.findOneAndUpdate({productName},{productName: newProductName,basePrice,quantity,category,image})
        .then(()=>{
            res.status(200);
            res.json({message: "Product updated!"});
        })
        .catch(()=>{
            res.status(500);
            res.json({message:"An error occurred!"});
        });
    };
});


productRouter.post('/deleteProduct',async (req,res)=>{
    const {productName} = req.body;
    if(!productName || productName.length < 0){
        res.status(400);
        res.json({message: 'ProductName required!'});
    }else{
        await conectarBanco();
        await product.findOneAndDelete({productName})
        .then(()=>{
            res.status(200);
            res.json({message: "Product deleted!"});
        })
        .catch(()=>{
            res.status(500);
            res.json({message: "An error ocurred!"});
        });
    };
});

module.exports = {
    productRouter
};
