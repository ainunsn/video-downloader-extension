import express from 'express';
import cors from 'cors';
import { router } from './routes';

export const app = express();
app.use(cors());
app.disable('x-powered-by');
app.use(express.json({ limit: '16kb' }));
app.use('/api', router);

app.use((_request, response) => {
  response.status(404).json({ status: 404, error: 'Not found' });
});
