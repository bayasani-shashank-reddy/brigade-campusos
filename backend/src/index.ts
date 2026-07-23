import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'CampusPilot AI API is running' });
});

import aiRouter from './routes/ai.routes';

app.use('/api/chat', aiRouter);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
