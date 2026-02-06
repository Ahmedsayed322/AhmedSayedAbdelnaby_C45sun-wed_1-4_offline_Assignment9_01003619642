import { Router } from 'express';
import { auth } from '../../middlewares/auth/auth.middleware.js';
import { successResponse } from '../../utils/response/success.response.js';
import {
  createNote,
  updateNote,
  replaceNote,
  updateAll,
  deleteNote,
  paginateSort,
  getNote,
  getNotesByContent,
  notWithUser,
  aggregate,
  deleteAll,
} from './note.service.js';
const router = Router();
router.post('/', auth, async (req, res, next) => {
  await createNote(req.user, req.body);
  return successResponse(res, 'Note created');
});
router.patch('/all', auth, async (req, res, next) => {
  await updateAll(req.user, req.body);
  return successResponse(res, 'all notes updated', 200);
});

router.patch('/:noteId', auth, async (req, res, next) => {
  const note = await updateNote(req);
  return successResponse(res, 'Note updated', 200, { note });
});
router.put('/replace/:noteId', auth, async (req, res, next) => {
  const note = await replaceNote(req);
  return successResponse(res, 'Note replaced', 200, { note });
});
router.delete('/:noteId', auth, async (req, res, next) => {
  const note = await deleteNote(req.params.noteId, req.user);
  return successResponse(res, 'deleted', 200, { note });
});
router.get('/paginate-sort', auth, async (req, res, next) => {
  const notes = await paginateSort(req.query, req.user);
  return successResponse(res, 'done', 200, { notes });
});
router.get('/note-by-content', auth, async (req, res, next) => {
  const notes = await getNotesByContent(req.query.content, req.user);
  return successResponse(res, 'done', 200, { notes });
});
router.get('/note-with-user', auth, async (req, res, next) => {
  const notes = await notWithUser(req.user);
  return successResponse(res, 'done', 200, { notes });
});
router.get('/aggregate', auth, async (req, res, next) => {
  const notes = await aggregate(req.query, req.user);
  return successResponse(res, 'done', 200, { notes });
});
router.get('/:noteId', auth, async (req, res, next) => {
  const notes = await getNote(req.params.noteId, req.user);
  return successResponse(res, 'done', 200, { notes });
});
router.delete('/', auth, async (req, res, next) => {
  await deleteAll(req.user);
  return successResponse(res, 'deleted', 200);
});

export default router;
