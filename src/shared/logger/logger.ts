import winston from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';
import { getContext } from './context';
import fs from 'fs';
import path from 'path';

const { combine, timestamp, printf, colorize } = winston.format;
const isProd = process.env.NODE_ENV === 'production';
const logDir = process.env.LOG_DIRECTORY || path.join(process.cwd(), 'logs');

// Ensure log directory exists for file transports
try {
  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
  }
} catch {}

const logFormat = printf(({ level, message, timestamp, ...meta }) => {
  const metaString = Object.keys(meta).length ? JSON.stringify(meta) : '';
  return `${timestamp} [${level}]: ${message} ${metaString}`;
});

// Custom format to inject request context (requestId, userId)
const withContext = winston.format((info) => {
  const ctx = getContext();
  if (ctx.requestId && info.requestId === undefined) info.requestId = ctx.requestId;
  if (ctx.userId && info.userId === undefined) info.userId = ctx.userId;
  return info;
});

const baseFormat = isProd
  ? combine(
      withContext(),
      timestamp(),
      winston.format.errors({ stack: true }),
      winston.format.splat(),
      winston.format.json()
    )
  : combine(
      withContext(),
      timestamp(),
      winston.format.errors({ stack: true }),
      winston.format.splat(),
      logFormat
    );

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: baseFormat,
  transports: [
    new winston.transports.Console({
      format: isProd
        ? combine(timestamp(), winston.format.json())
        : combine(colorize(), timestamp(), logFormat),
    }),
    new DailyRotateFile({
      filename: path.join(logDir, 'app-%DATE%.log'),
      datePattern: 'YYYY-MM-DD',
      maxSize: '10m',
      maxFiles: '14d'
    }),
    new DailyRotateFile({
      level: 'error',
      filename: path.join(logDir, 'error-%DATE%.log'),
      datePattern: 'YYYY-MM-DD',
      maxSize: '10m',
      maxFiles: '30d'
    }),
  ],
});

export default logger;
