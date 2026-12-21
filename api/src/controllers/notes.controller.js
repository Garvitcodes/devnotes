import mongoose from 'mongoose';
import { Note } from '../models/Note.js';
import { HttpError } from '../utils/HttpError.js';

// Every query includes the owner, so users can only ever see their own notes
const mine = req => ({ owner: req.user._id });

// GET /api/notes?tag=js&q=hooks&page=1&limit=20
export async function listNotes(req, res) {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.max(1, Math.min(100, Number(req.query.limit) || 20));

  const filter = mine(req);
  if (req.query.tag) filter.tags = String(req.query.tag);
  if (req.query.q) filter.$text = mongoose.trusted({ $search: String(req.query.q) });

  const [data, total] = await Promise.all([
    Note.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    Note.countDocuments(filter),
  ]);
  res.json({ data, page, limit, total });
}

// GET /api/notes/tags → ["js", "react", ...]
export async function listTags(req, res) {
  const tags = await Note.distinct('tags', mine(req));
  res.json(tags.sort());
}

export async function getNote(req, res) {
  const note = await Note.findOne({ _id: req.params.id, ...mine(req) });
  if (!note) throw new HttpError(404, 'Note not found');   // 404 even if it's someone else's
  res.json(note);
}

export async function createNote(req, res) {
  const note = await Note.create({ ...req.body, owner: req.user._id });
  res.status(201).json(note);
}

export async function updateNote(req, res) {
  const note = await Note.findOneAndUpdate({ _id: req.params.id, ...mine(req) }, req.body, {
    returnDocument: 'after',
    runValidators: true,
  });
  if (!note) throw new HttpError(404, 'Note not found');
  res.json(note);
}

export async function deleteNote(req, res) {
  const note = await Note.findOneAndDelete({ _id: req.params.id, ...mine(req) });
  if (!note) throw new HttpError(404, 'Note not found');
  res.status(204).end();
}
