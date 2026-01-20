const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
require('dotenv').config();
const { apiRouter } = require('./routes/index.js');
const swaggerUi = require('swagger-ui-express');
const swaggerJsDoc = require('swagger-jsdoc');
const CSS_URL = "https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.1.0/swagger-ui.min.css"

const PORT = process.env.PORT;

app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json());

const swaggerOptions = {
    swaggerDefinition: {
      openapi: '3.0.0',
      info: {
        title: 'Egito Cell API',
        version: '1.0.0',
        description: 'Todos esses endpoints, exceto o de login, necessitam do campo "access-token" no header com o token de autorização gerado ao realizar login.',
      },
      servers: [
        { url: "https://egitocell-api.vercel.app" }
      ],
    },
    apis: ['./routes/v1/*/*.js'],
};


const swaggerSpec = swaggerJsDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec,{
  customCss:
        '.swagger-ui .opblock .opblock-summary-path-description-wrapper { align-items: center; display: flex; flex-wrap: wrap; gap: 0 10px; padding: 0 10px; width: 100%; }',
  customCssUrl: CSS_URL,
}));
app.use('/api',apiRouter);

app.use(cors({
  origin: '*',
  allowedHeaders : '*'
}));


app.listen(PORT,async ()=>{
  console.log(`Running on port ${PORT}`);
});

