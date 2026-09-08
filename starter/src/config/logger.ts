import { createLogger, format, transports } from 'winston';
import morgan from 'morgan';

const isDev = process.env['NODE_ENV'] !== 'production';

const loggerFormat = isDev
  ? format.combine(
      format.timestamp(),
      format.colorize(),
      format.printf(({ timestamp, level, message }) => {
        return `${timestamp} ${level}: ${message}`;
      }),
    )
  : format.combine(
      format.timestamp(),
      format.json(),
    );

export const logger = createLogger({
  level: isDev ? 'http' : 'warn',
  format: loggerFormat,

  transports: [
    new transports.Console(),

    ...(isDev
      ? []
      : [
          new transports.File({
            filename: 'logs/error.log',
            level: 'error',
          }),
        ]),
  ],
});

export const morganStream = {
  write: (message: string): void => {
    logger.http(message.trim());
  },
};

const morganFormat = isDev ? 'dev' : 'combined';

export const morganMiddleware = morgan(morganFormat, {
  stream: morganStream,
});