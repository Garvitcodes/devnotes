import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import authRouter from './routes/auth.routes.js';
import notesRouter from './routes/notes.routes.js';
import { requireAuth } from './middleware/auth.js';
import { notFound, errorHandler } from './middleware/error.js';

export const app = express();

app.use(helmet());
if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));   // quiet during tests
app.use(express.json({ limit: '100kb' }));
app.use(cookieParser());                    // reads cookies into req.cookies

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRouter);
app.use('/api/notes', requireAuth, notesRouter);   // every notes route needs a login

app.use('/api', notFound);
app.use(errorHandler);
