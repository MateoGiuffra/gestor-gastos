import pino from 'pino';

const level = (process.env.LOG_LEVEL || 'info').toLowerCase();

let transport: pino.TransportSingleOptions | undefined;

if (level === 'debug' || level === 'trace') {
  try {
    transport = {
      target: 'pino-pretty',
      options: { colorize: true, translateTime: 'HH:MM:ss', ignore: 'pid,hostname' },
    };
  } catch {
    transport = undefined;
  }
}

export const logger = pino({ level, transport });
