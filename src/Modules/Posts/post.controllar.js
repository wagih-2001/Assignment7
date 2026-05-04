import { Router } from "express";
import * as postService from './post.service.js';

const router = Router();

// Create Post
router.post('/posts', postService.createPost);

// Delete Post
router.delete('/posts/:postId', postService.deletePost);

// Details (User + Comments)
router.get('/posts/details', postService.getPostDetails);

// Comments count
router.get('/posts/comment-count', postService.getPostsCommentCount);

export default router;

