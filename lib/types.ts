import { z } from "zod";
const text = z.string().max(3000);
const gathering = z.object({
  id: text.regex(/^[a-z0-9-]+$/),
  title: text,
  category: text,
  venue: text,
  area: text,
  start: z.iso.datetime({ offset: true }),
  end: z.iso.datetime({ offset: true }).optional(),
  image: text.regex(/^[a-z-]+$/),
  description: text,
  menu: z.array(text),
  capacity: z.number().int().positive(),
  published: z.boolean(),
  potluck: z.boolean().optional(),
  question: text.optional(),
  source: z.url({ protocol: /^https$/ }).optional(),
  collaborator: text.optional(),
  agenda: z.array(text).optional(),
});
const guest = z.object({
  id: text,
  eventId: text,
  name: text,
  email: text,
  quantity: z.number().int().positive(),
  dietary: text,
  access: text,
  dish: text.optional(),
  category: text.optional(),
  dishNotes: text.optional(),
  contribution: z.boolean().optional(),
  status: z.enum(["confirmed", "waitlist"]),
  seed: z.boolean().optional(),
  checkedIn: z.boolean().optional(),
  answer: text.optional(),
});
const inquiry = z.object({
  id: text,
  type: text,
  name: text,
  email: text,
  organization: text,
  date: text,
  attendance: text,
  location: text,
  message: text,
  read: z.boolean().optional(),
});
export const demoSchema = z.object({
  guests: z.array(guest),
  saved: z.array(text),
  events: z.array(gathering.omit({ source: true })),
  subscribers: z.array(text),
  inquiries: z.array(inquiry),
});
export type Guest = z.infer<typeof guest>;
export type Gathering = z.infer<typeof gathering>;
export type Inquiry = z.infer<typeof inquiry>;
export type Demo = z.infer<typeof demoSchema>;
