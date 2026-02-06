import { Router } from 'express';
import { deleteUser, login, signup, updateUser } from './user.service.js';
import { auth } from '../../middlewares/auth/auth.middleware.js';
import { successResponse } from '../../utils/response/success.response.js';
const router = Router();
router.post('/signup', async (req, res, next) => {
  await signup(req.body);
  return successResponse(res, 'user added successfully', 201);
});
router.post('/login', async (req, res, next) => {
  const token = await login(req.body);
  return successResponse(res, 'login successfully', 200, { token });
});

router.patch('/', auth, async (req, res, next) => {
  await updateUser(req.user, req.body);
  return successResponse(res, ' user updated', 200);
});
router.delete('/', auth, async (req, res, next) => {
  await deleteUser(req.user);
  return successResponse(res, 'user deleted.', 200);
});
router.get('/', auth, async (req, res, next) => {
  return successResponse(res, 'done.', 200, { user: req.user });
});
export default router;
