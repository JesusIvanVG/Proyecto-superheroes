import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { Model } from 'objection';
import db from './database';

// Importar rutas
import heroRoutes from './routes/hero.routes';
import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes';
import favoritesRoutes from './routes/favorites.routes';

// Configurar variables de entorno
dotenv.config();

// Inicializar Objection.js con Knex
Model.knex(db);

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Servir estáticamente la carpeta pública
app.use(express.static(path.join(__dirname, '../public')));

// Ruta de API para superhéroes
app.use('/api/superheroes', heroRoutes);
// Rutas de API para Usuarios, Auth y Favoritos (para hacer match con el frontend)
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/heroes/favorites', favoritesRoutes);

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
  console.log(`El Dashboard está disponible en: http://localhost:${port}/`);
});
