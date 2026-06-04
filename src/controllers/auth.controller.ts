import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';

export const registerUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { nombre, email, password, role } = req.body;
    
    // Check if user already exists
    const existingUser = await User.query().findOne({ email });
    if (existingUser) {
      res.status(400).json({ message: 'El correo ya está registrado' });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.query().insert({
      nombre,
      email,
      password: hashedPassword,
      role: role || 'user'
    });

    res.status(201).json({ message: 'Usuario registrado con éxito', user: { id: newUser.id, nombre: newUser.nombre, email: newUser.email } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al registrar usuario' });
  }
};

export const loginUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    const user = await User.query().findOne({ email });
    if (!user) {
      res.status(401).json({ message: 'Credenciales inválidas' });
      return;
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      res.status(401).json({ message: 'Credenciales inválidas' });
      return;
    }

    const secret = process.env.JWT_SECRET || 'supersecret';
    const token = jwt.sign({ id: user.id, role: user.role }, secret, { expiresIn: '1d' });

    res.status(200).json({ 
      message: 'Login exitoso', 
      token, 
      nombre: user.nombre,
      user: { id: user.id, email: user.email, role: user.role } 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al iniciar sesión' });
  }
};
