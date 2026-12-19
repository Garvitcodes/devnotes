import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import notesRouter from './routes/notes.routes.js';
import { notFound, errorHandler } from './middleware/error.js';

export const app = express();

app.use(helmet());                          // security headers
app.use(morgan('dev'));                     // log each request: GET /api/notes 200 3 ms
app.use(express.json({ limit: '100kb' }));  // parse JSON bodies into req.body

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/notes', notesRouter);

app.use('/api', notFound);                  // unknown /api routes → 404 JSON
app.use(errorHandler);                      // must be last
