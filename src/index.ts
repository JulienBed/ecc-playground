import express from 'express';
import tasksRouter from './routes/tasks';
import usersRouter from './routes/users';
import { logger } from './utils/logger';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/tasks', tasksRouter);
app.use('/users', usersRouter);

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});

export default app;
