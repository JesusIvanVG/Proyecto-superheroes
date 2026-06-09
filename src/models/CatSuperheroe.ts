import { Model } from 'objection';

export class CatSuperheroe extends Model {
  id!: number;
  nombre!: string;
  poder!: string;
  fortaleza!: string;
  resistencia!: string;
  debilidad!: string;
  imagen_url!: string;
  precio?: number; // New column for e-commerce
  created_at!: string;

  static get tableName() {
    return 'catsuperheroe';
  }

  static get jsonSchema() {
    return {
      type: 'object',
      required: ['nombre', 'poder', 'imagen_url'],
      properties: {
        id: { type: 'integer' },
        nombre: { type: 'string', minLength: 1, maxLength: 255 },
      }
    };
  }
}
