import { Request, Response } from 'express';
import { Favorite } from '../models/Favorite';
import { CatSuperheroe } from '../models/CatSuperheroe';

export const getFavorites = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user.id;
    // We fetch favorites and join with CatSuperheroe to return full hero objects
    const favorites = await Favorite.query()
      .where('user_id', userId)
      .withGraphFetched('superheroe');
      
    // the frontend expects an array of superheroes directly
    const mappedHeroes = favorites.map((f: any) => f.superheroe);
    res.status(200).json(mappedHeroes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener favoritos' });
  }
};

export const addFavorite = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user.id;
    const { heroId, heroeId } = req.body;
    // Fronted might send heroId or heroeId based on different services
    const finalHeroId = heroId || heroeId;

    if (!finalHeroId) {
      res.status(400).json({ message: 'Falta el ID del héroe' });
      return;
    }

    const existing = await Favorite.query().findOne({ user_id: userId, superheroe_id: finalHeroId });
    if (existing) {
      res.status(400).json({ message: 'El héroe ya está en favoritos' });
      return;
    }

    await Favorite.query().insert({ user_id: userId, superheroe_id: finalHeroId });
    res.status(201).json({ message: 'Añadido a favoritos' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al añadir favorito' });
  }
};

export const removeFavorite = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user.id;
    const { id } = req.params; // heroeId in URL

    await Favorite.query().delete().where({ user_id: userId, superheroe_id: id });
    res.status(200).json({ message: 'Eliminado de favoritos' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al eliminar favorito' });
  }
};
