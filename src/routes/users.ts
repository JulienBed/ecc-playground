import { Router, Request, Response } from 'express';
import { findUserByCredentials, createUser, generateToken } from '../services/auth.service';
import { validateEmail, validatePassword } from '../utils/validator';
import { logger } from '../utils/logger';

const router = Router();

// POST /users/register
router.post('/register', async (req: Request, res: Response) => {
  const { email, password } = req.body as { email: string; password: string };

  const emailCheck = validateEmail(email);
  if (!emailCheck.valid) {
    res.status(400).json({ error: emailCheck.error });
    return;
  }

  const passwordCheck = validatePassword(password);
  if (!passwordCheck.valid) {
    res.status(400).json({ error: passwordCheck.error });
    return;
  }

  try {
    const user = await createUser(email, password);
    const token = generateToken(user);
    res.status(201).json({ token, userId: user.id });
  } catch (err) {
    logger.error('Registration failed', { error: (err as Error).message });
    res.status(500).json({ error: 'Registration failed' });
  }
});

// POST /users/login
router.post('/login', async (req: Request, res: Response) => {
  const { email, password } = req.body as { email: string; password: string };

  const user = await findUserByCredentials(email, password);
  if (!user) {
    res.status(401).json({ error: 'Invalid credentials' });
    return;
  }

  const token = generateToken(user);
  res.json({ token, userId: user.id });
});

export default router;
