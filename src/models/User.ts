import { Model } from 'objection';

export class User extends Model {
  static get tableName() {
    return 'users';
  }

  id!: number;
  nombre!: string;
  email!: string;
  password!: string;
  role!: string;
}
