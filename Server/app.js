import express from 'express';
import trendsRouter from './routers/trends.js';
import createEmissionRouter from './routers/emission.js';
import router from './routers/animals.js';
import createEmissionChartsRouter from './routers/emission_animal.js';

import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

import compression from 'compression';


// Swagger Documentation

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Express API for Emissions and Wildlife',
    version: '1.0.0',
  },
};

const options = {
  swaggerDefinition,
  // Paths to files containing OpenAPI definitions
  apis: ['Server/routers/*.js'],
};

const swaggerSpec = swaggerJSDoc(options);

const app = express(); 

app.use(compression());

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// route to set browser cache-control
app.use((req, res, next)=>{
  res.set({
    'Cache-Control': 'max-age=31536000'
  });
  next();
});

//emission route
app.use('/api/emission', createEmissionRouter());

// Animal route
app.use('/api/endangered_animal', router);

//trends routes
app.use('/api/trends', trendsRouter);

// route to handle animal + emission data for chart
app.use('/api/charts', createEmissionChartsRouter());
 
///other routes
app.use(express.static('../client/dist'));

app.use((req, res) => {
  res.status(404).send('Page not found');
});

export default app;