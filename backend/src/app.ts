import express from 'express';
import { router } from './routes';

export const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '16kb' }));
app.use('/api', router);

app.use((_request, response) => {
  response.status(404).json({ status: 404, error: 'Not found' });
});
