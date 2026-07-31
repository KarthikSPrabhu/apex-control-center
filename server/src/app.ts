import express from 'express';
import cors from 'cors';
import { config } from './config/index.js';
import { requestLogger } from './middleware/logging.middleware.js';
import { errorHandler } from './middleware/error.middleware.js';
import apiRouter from './routes/index.js';

const app = express();

// Middleware
app.use(
  cors({
    origin: config.corsOrigin,
    credentials: true,
  }),
);
app.use(express.json());
app.use(requestLogger);

// Mounting APIs
app.use('/api', apiRouter);

// Fallback Route for Undefined Enpoints
app.use('*', (req, res, next) => {
  res.status(404);
  next(new Error(`API path '${req.baseUrl}' not found`));
});

// Error handling middleware
app.use(errorHandler);

export default app;
