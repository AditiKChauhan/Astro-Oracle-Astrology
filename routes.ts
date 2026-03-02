import { z } from "zod";
import { insertProfileSchema, profiles, insertConversationSchema, conversations, insertMessageSchema, messages } from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  profiles: {
    create: {
      method: 'POST' as const,
      path: '/api/profiles' as const,
      input: insertProfileSchema,
      responses: {
        201: z.custom<typeof profiles.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    getLatest: {
      method: 'GET' as const,
      path: '/api/profiles/latest' as const,
      responses: {
        200: z.custom<typeof profiles.$inferSelect>(),
        404: errorSchemas.notFound,
      }
    }
  },
  chat: {
    send: {
      method: 'POST' as const,
      path: '/api/chat' as const,
      input: z.object({
        profileId: z.number(),
        message: z.string()
      }),
      responses: {
        200: z.object({
          response: z.string(),
        }),
        400: errorSchemas.validation,
        500: errorSchemas.internal,
      }
    },
    history: {
      method: 'GET' as const,
      path: '/api/chat/:profileId' as const,
      responses: {
        200: z.array(z.custom<typeof messages.$inferSelect>()),
      }
    }
  },
  astrology: {
    dailyPrediction: {
      method: 'GET' as const,
      path: '/api/astrology/daily/:profileId' as const,
      responses: {
        200: z.object({
          prediction: z.string(),
          theme: z.string(),
        }),
        404: errorSchemas.notFound,
        500: errorSchemas.internal,
      }
    },
    futurePrediction: {
      method: 'GET' as const,
      path: '/api/astrology/future/:profileId' as const,
      responses: {
        200: z.object({
          prediction: z.string(),
        }),
        404: errorSchemas.notFound,
        500: errorSchemas.internal,
      }
    },
    upcomingEvents: {
      method: 'GET' as const,
      path: '/api/astrology/events/:profileId' as const,
      responses: {
        200: z.object({
          events: z.string(),
        }),
        404: errorSchemas.notFound,
        500: errorSchemas.internal,
      }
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

export type ProfileInput = z.infer<typeof api.profiles.create.input>;
export type ProfileResponse = z.infer<typeof api.profiles.create.responses[201]>;
export type ChatInput = z.infer<typeof api.chat.send.input>;
export type ChatResponse = z.infer<typeof api.chat.send.responses[200]>;
export type DailyPredictionResponse = z.infer<typeof api.astrology.dailyPrediction.responses[200]>;
export type FuturePredictionResponse = z.infer<typeof api.astrology.futurePrediction.responses[200]>;
export type UpcomingEventsResponse = z.infer<typeof api.astrology.upcomingEvents.responses[200]>;
