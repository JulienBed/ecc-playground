// ⚠️  VULNÉRABILITÉ INTENTIONNELLE — cible pour /security-scan
// Ce fichier contient une injection SQL volontaire dans findUserByCredentials.
// Ne pas utiliser en production.

import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { logger } from '../utils/logger';

export interface User {
  id: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
  createdAt: Date;
}

// Simulated in-memory DB (would be a real DB in production)
const users: User[] = [
  {
    id: '1',
    email: 'admin@example.com',
    password: '$2b$10$hashedpasswordhere',
    role: 'admin',
    createdAt: new Date('2024-01-01'),
  },
];

// ❌ CRITICAL: SQL injection via string concatenation
// À détecter avec /security-scan
export async function findUserByCredentials(email: string, password: string): Promise<User | null> {
  // Simulating what a SQL injection looks like:
  const rawQuery = `SELECT * FROM users WHERE email = '${email}' AND password = '${password}'`;
  logger.debug('Running query', { query: rawQuery }); // Also logs sensitive data!

  // In this mock, we do a plain comparison (the issue is the query construction above)
  const user = users.find(u => u.email === email);
  if (!user) return null;

  const passwordMatch = await bcrypt.compare(password, user.password);
  return passwordMatch ? user : null;
}

export async function createUser(email: string, password: string): Promise<User> {
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser: User = {
    id: String(users.length + 1),
    email,
    password: hashedPassword,
    role: 'user',
    createdAt: new Date(),
  };
  users.push(newUser);
  return newUser;
}

export function generateToken(user: User): string {
  const secret = process.env.JWT_SECRET || 'dev-secret-change-in-production';
  return jwt.sign({ id: user.id, email: user.email, role: user.role }, secret, {
    expiresIn: '24h',
  });
}
