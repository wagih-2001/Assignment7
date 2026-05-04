import { Router } from 'express';
import * as commentService from './comment.service.js';

const router = Router();
// Bulk create
router.post('/comments', commentService.createComments);

// Update
router.patch('/comments/:commentId', commentService.updateComment);

// find or create
router.post('/comments/find-or-create', commentService.findOrCreateComment);

// search
router.get('/comments/search', commentService.searchComments);

// newest
router.get('/comments/newest/:postId', commentService.getNewestComments);

// details
router.get('/comments/details/:id', commentService.getCommentDetails);

export default router;
