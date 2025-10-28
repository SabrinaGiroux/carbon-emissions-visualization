import express from 'express';
// below is temporary
import trendsRouter from './routers/trends.js';
import createEmissionRouter from './routers/emission.js';
import router from './routers/animals.js';
import { readDataset } from './utils/read-db.js';

const app = express(); 

//enable JSON parsing for all routes
app.use(express.json());

//emission route
app.use('/api/emission', createEmissionRouter(readDataset));

// Animal route
app.use('/api/endangered_animal', router);

//trends route
app.use('/api/trends', trendsRouter);
 
///other routes
app.use(express.static('public'));

app.use((req, res) => {
  res.status(404).send('Page not found');
});

export default app;