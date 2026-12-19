import { HttpError } from "../utils/HttpError.js";

let notes = [];
let nextId = 1;

function findNote(id) {
    const note = notes.find(n => n.id === id);
    if (!note) throw new HttpError(404, `Note with id ${id} not found`);
    return note;
}

export function getAllNotes(req, res) {
    res.json(notes);
}

export function listNotes(req, res) {
    const { tag } = req.query;
    return res.json(tag ? notes.filter(note => note.tags.includes(tag)) : notes);
}

export function getNote(req, res) {
    res.json(findNote(Number(req.params.id)));
}

export function createNote(req, res) {
    const note = { id: nextId++, ...req.body, createdAt: new Date().toISOString() };
    notes.push(note);
    res.status(201).json(note);
}

export function updateNote(req, res) {
    const note = findNote(Number(req.params.id));
    Object.assign(note, req.body);
    res.json(note);
}

export function deleteNote(req, res) {
    const note = findNote(Number(req.params.id));
    notes = notes.filter(n => n.id !== note.id);
    res.status(204).end();
}