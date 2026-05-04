import { Router } from 'express';
import * as userService from './user.service.js';

const router = Router();

router.get('/', userService.getAllUsers);
router.post('/users/signup', userService.signup);
router.put('/users/:id', userService.upsertUser);
router.get('/users/by-email', userService.getByEmail);
router.get('/users/:id', userService.getById);

export default router;
