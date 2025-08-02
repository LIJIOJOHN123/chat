import winston from 'winston';
import 'winston-daily-rotate-file';
import path from 'path';
import fs from 'fs';

// Create logs directory if it doesn't exist
const logDir = 'logs';
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

// Define date pattern
const datePattern = 'YYYY-MM-DD';

// Configure daily rotate file for error logs
const errorTransport = new winston.transports.DailyRotateFile({
  filename: path.join(logDir, `error-%DATE%.log`),
  datePattern,
  level: 'error',
  zippedArchive: false,   // set to true if you want archived logs zipped
  maxSize: '20m',
  maxFiles: '14d',         // keep logs for 14 days
});

// Configure daily rotate file for combined logs (info and up)
const combinedTransport = new winston.transports.DailyRotateFile({
  filename: path.join(logDir, `combined-%DATE%.log`),
  datePattern,
  level: 'info',
  zippedArchive: false,
  maxSize: '20m',
  maxFiles: '14d',
});

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  defaultMeta: { service: 'user-service' },
  transports: [errorTransport, combinedTransport],
});

// Console logging in development
if (process.env.NODE_ENV !== 'production') {
  logger.add(
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      ),
    })
  );
}

export default logger;
