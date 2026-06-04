import { Router } from 'express';
import { registerUser } from '../controllers/auth.controller';

const router = Router();

// Frontend sends POST /api/users to register
router.post('/', registerUser);

export default router;
