const express = require('express');
const categoryRouter = express.Router();
const { category } = require('../../../models/category');
const { product } = require('../../../models/product');
const { conectarBanco } = require('../../../services/database');

/** 
 * @swagger
 * 
 * /api/v1/category/all:
 *   get:
 *     summary: Retorna todas as categorias
 *     tags: [
 *          "Categoria"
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
 *         description: Categorias retonardas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   categoryName:
 *                     type: string
 *                     example: "Smartphones"
 *                 
 *       404:
 *         description: Nenhuma categoria encontrada
 *         content:
 *           application/json:
 *             schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: "None categories were found!"
 *       500:
 *         description: Erro de servidor 
 *         content:
 *           application/json:
 *             schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: "An error occurred!"
 *      
 */

categoryRouter.get("/all",async (req,res)=>{
    await conectarBanco();
    await category.find({})
    .then((categories)=>{
        if(categories.length == 0){
            res.status(404);
            res.json({message: "None categories were found!"});
        }else{
            res.status(200);
            res.json({categories});
        };
    })
    .catch((err)=>{
        res.status(500)
        res.json({message:"An error occurred!", err});
    });
});

/** 
 * @swagger
 * 
 * /api/v1/category/registerCategory:
 *   post:
 *     summary: Cadastra uma categoria
 *     tags: [
 *          "Categoria"
 *      ]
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
 *                  - categoryName
 *               properties:
 *                  categoryName:
 *                    type: string
 *                    example: "Smartphone"
 *                    description: "Nome da categoria, que é um nome único."
 *     responses:
 *       201:
 *         description: Categoria cadastrada
 *         content:
 *           application/json:
 *             schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: "Category registered!"
 *                 
 *       400:
 *         description: Algum dado inválido
 *         content:
 *           application/json:
 *             schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: "Invalid data!"
 *       500:
 *         description: Erro de servidor 
 *         content:
 *           application/json:
 *             schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: "An error occurred!"
 *      
 */



categoryRouter.post("/registerCategory",async (req,res)=>{
    const { categoryName } = req.body;
    if(!categoryName || categoryName.length === 0){
        res.status(400);
        res.json(JSON.stringify({message: "categoryName is required!"}));
    };
    const newCategory = new category({
        categoryName
    });
    await conectarBanco();
    await newCategory.save()
    .then(()=>{
        res.status(201);
        res.json({message: "Category registered!"});
    })
    .catch(()=>{
        res.status(500);
        res.json({message: "An error occurred!"});
    });
});


/** 
 * @swagger
 * 
 * /api/v1/category/updateCategory:
 *   patch:
 *     summary: Atualiza o nome da categoria
 *     tags: [
 *          "Categoria"
 *      ]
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
 *                  - categoryName
 *                  - newCategoryName
 *               properties:
 *                  categoryName:
 *                    type: string
 *                    example: "Smartphone"
 *                    description: "Nome da categoria existente."
 *                  newCategoryName:
 *                    type: string
 *                    example: "iPhone"
 *                    description: "Novo nome da categoria."
 *     responses:
 *       200:
 *         description: Categoria atualizada
 *         content:
 *           application/json:
 *             schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: "Category name was updated and all its products."
 *                 
 *       400:
 *         description: Algum dado inválido
 *         content:
 *           application/json:
 *             schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: "Invalid data!"
 *       500:
 *         description: Erro de servidor 
 *         content:
 *           application/json:
 *             schema:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: "An error occurred!"
 *      
 */



categoryRouter.patch("/updateCategory",async (req,res)=>{
    const {categoryName, newCategoryName} = req.body;
    if(!categoryName || categoryName.length === 0){
        res.status(400);
        res.json(JSON.stringify({message: "categoryName is required!"}));
    }else if(!newCategoryName || newCategoryName.length ===0){
        res.status(400);
        res.json({message:"newCategoryName is required!"});
    }else{
        await conectarBanco();
        await category.findOneAndUpdate({categoryName},{categoryName : newCategoryName})
        .then(async ()=>{
            await conectarBanco();
            await product.updateMany({category: categoryName},{category: newCategoryName})
            .then(()=>{
                res.status(200);
                res.json({message:"Category name was updated and all its products."});
            })
            .catch(()=>{
                res.status(500);
                res.json({message: "An error occurred!"});
            });
        })
        .catch(()=>{
            res.status(500);
            res.json({message: "An error occurred!"});
        });
    };
});



module.exports = {
    categoryRouter
};