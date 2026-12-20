import mongoose from 'mongoose';
import { Note } from '../models/Note.js';
import { HttpError } from '../utils/HttpError.js';

// GET /api/notes?tag=js&q=hooks&page=1&limit=20
export async function listNotes(req, res) {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Number(req.query.limit) || 20);

  const filter = {};
  if (req.query.tag) filter.tags = String(req.query.tag);
  if (req.query.q) filter.$text = mongoose.trusted({ $search: String(req.query.q) });

  const [data, total] = await Promise.all([
    Note.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    Note.countDocuments(filter),
  ]);
  res.json({ data, page, limit, total });
}

export async function getNote(req, res) {
  const note = await Note.findById(req.params.id);
  if (!note) throw new HttpError(404, 'Note not found');
  res.json(note);
}

export async function createNote(req, res) {
  const note = await Note.create(req.body);
  res.status(201).json(note);
}

export async function updateNote(req, res) {
  const note = await Note.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: 'after',                 // return the updated note, not the old one
    runValidators: true,
  });
  if (!note) throw new HttpError(404, 'Note not found');
  res.json(note);
}

export async function deleteNote(req, res) {
  const note = await Note.findByIdAndDelete(req.params.id);
  if (!note) throw new HttpError(404, 'Note not found');
  res.status(204).end();
}
