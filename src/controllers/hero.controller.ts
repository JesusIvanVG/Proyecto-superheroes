import { Request, Response } from 'express';
import { CatSuperheroe } from '../models/CatSuperheroe';

// Obtener todos los superheroes
export const getHeroes = async (req: Request, res: Response) => {
  try {
    const heroes = await CatSuperheroe.query();
    res.json(heroes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener los superhéroes' });
  }
};

// Obtener un superheroe por id
export const getHeroeById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const heroe = await CatSuperheroe.query().findById(id as string);
    if (!heroe) {
      res.status(404).json({ message: 'Superhéroe no encontrado' });
      return;
    }
    res.json(heroe);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener el superhéroe' });
  }
};

// Crear un nuevo superheroe
export const createHero = async (req: Request, res: Response): Promise<void> => {
  try {
    const { nombre, poder, fortaleza, resistencia, debilidad, imagen_url, precio } = req.body;
    
    // Validación
    if (!nombre || !poder || !imagen_url) {
      res.status(400).json({ message: 'Faltan campos requeridos: nombre, poder, imagen_url' });
      return;
    }

    const newHero = await CatSuperheroe.query().insert({
      nombre, poder, fortaleza, resistencia, debilidad, imagen_url, precio
    });
    
    res.status(201).json(newHero);
  } catch (error: any) {
    console.error(error);
    if (error.name === 'UniqueViolationError') {
      res.status(409).json({ message: 'El superhéroe ya existe' });
      return;
    }
    res.status(500).json({ message: 'Error al crear el superhéroe' });
  }
};

// Actualizar un superheroe
export const updateHero = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { nombre, poder, fortaleza, resistencia, debilidad, imagen_url, precio } = req.body;
    
    const updatedHero = await CatSuperheroe.query().patchAndFetchById(id as string, {
      nombre, poder, fortaleza, resistencia, debilidad, imagen_url, precio
    });
    
    if (!updatedHero) {
      res.status(404).json({ message: 'Superhéroe no encontrado' });
      return;
    }
    
    res.json(updatedHero);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al actualizar el superhéroe' });
  }
};

// Eliminar un superheroe
export const deleteHero = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const deletedCount = await CatSuperheroe.query().deleteById(id as string);
    
    if (deletedCount === 0) {
      res.status(404).json({ message: 'Superhéroe no encontrado' });
      return;
    }
    
    res.json({ message: 'Superhéroe eliminado exitosamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al eliminar el superhéroe' });
  }
};
