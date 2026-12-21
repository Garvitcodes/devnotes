import { Router } from 'express';
import * as notes from '../controllers/notes.controller.js';
import { validate } from '../middleware/validate.js';
import { createNoteSchema, updateNoteSchema } from '../schemas/note.schema.js';

const router = Router();

router.get('/', notes.listNotes);
router.get('/tags', notes.listTags);         // must come before '/:id'
router.post('/', validate(createNoteSchema), notes.createNote);
router.get('/:id', notes.getNote);
router.patch('/:id', validate(updateNoteSchema), notes.updateNote);
router.delete('/:id', notes.deleteNote);

export default router;
