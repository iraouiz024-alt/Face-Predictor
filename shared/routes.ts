import { z } from 'zod';
import { insertPredictionSchema, predictions } from './schema';

export const errorSchemas = {
  validation: z.object({ message: z.string() }),
  internal: z.object({ message: z.string() }),
};

export const api = {
  predictions: {
    create: {
      method: 'POST' as const,
      path: '/api/predictions' as const,
      responses: {
        201: z.custom<typeof predictions.$inferSelect>(),
        400: errorSchemas.validation,
        500: errorSchemas.internal,
      },
    },
    list: {
      method: 'GET' as const,
      path: '/api/predictions' as const,
      responses: {
        200: z.array(z.custom<typeof predictions.$inferSelect>()),
      },
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
