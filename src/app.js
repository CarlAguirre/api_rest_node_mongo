import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import poductRoutes from './routes/products.routes.js';
import bodyParser from 'body-parser';


dotenv.config();


const app = express();
app.use(bodyParser.json());

// Conexión a la base de datos  MongoDB
mongoose.connect(process.env.MOGO_URL, {
    dbName: process.env.MONGO_DB_NAME
}).then(() => {
    console.log('Conectado a la base de datos MongoDB');
}).catch((error) => {
    console.error('Error al conectar a la base de datos MongoDB:', error);
});
const db = mongoose.connection;

// Rutas 
app.use('/', poductRoutes);

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Hello, World!');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}); 