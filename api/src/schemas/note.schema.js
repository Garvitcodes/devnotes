import { z } from "zod";
const fields = {
    title: z.string().min(1, 'Title is required').max(200),
    content: z.string().max(10_000),
    tags: z.array(z.string().trim().toLowerCase().min(1)).max(10),
}

export const createNoteSchema = z.object({
    title: fields.title,
    content: fields.content.default(''),
    tags: fields.tags.default([]),
});

export const updateNoteSchema = z.object(fields).partial().refine(data => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
});