import app from './app.js';
import { config } from './config/index.js';
import { logger } from './utils/logger.js';

app.listen(config.port, () => {
  logger.info(`Apex Control Center Server running in ${config.env} mode on port ${config.port}`);
});
