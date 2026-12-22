import { z } from 'zod';
import { MENU_CATEGORIES, TABLE_AREAS, TABLE_SHAPES } from '../../config/constants.js';
import { boolish, phone, text } from '../../utils/validation.js';

const hour = z.number().int().min(0).max(24);

export const profile = z.object({
  name: text(2, 80, 'Restaurant name'),
  phone,
  bio: z.string().trim().max(200),
  story: z.string().trim().max(2000),
  address: z.string().trim().max(160),
  cuisines: z.array(z.string().trim().min(1).max(30)).max(8),
  openHour: hour,
  closeHour: hour,
  takeaway: z.object({
    enabled: z.boolean(),
    note: z.string().trim().max(300),
    prepMinutes: z.number().int().min(5).max(180),
  }),
}).refine((d) => d.closeHour > d.openHour, { path: ['closeHour'], message: 'Closing hour must be after opening hour' });

export const post = z.object({ caption: z.string().trim().max(300).default('') });

export const menuItem = z.object({
  name: text(2, 60, 'Dish name'),
  description: z.string().trim().max(200).default(''),
  price: z.coerce.number().min(0).max(1_000_000),
  category: z.enum(MENU_CATEGORIES),
  isSignature: boolish.default(false),
  isAvailable: boolish.default(true),
});

export const table = z.object({
  label: text(1, 10, 'Table label'),
  seats: z.number().int().min(1).max(20),
  area: z.enum(TABLE_AREAS),
  shape: z.enum(TABLE_SHAPES),
});
