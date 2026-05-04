import dotenv from 'dotenv';
import { userRouter, postRouter, commentRouter } from './Modules/index.js';
import { connectDB, syncDB } from './DB/connection.js';
import { UserModel } from './DB/Models/user.model.js';
import { PostModel } from './DB/Models/post.model.js';
import { CommentModel } from './DB/Models/comment.model.js';

dotenv.config({ path: './src/config/dev.env' });

export const bootstrap = async (app, express) => {
  app.use(express.json());
  await connectDB();
  await syncDB();
  // http://localhost:3000/api/v1
  app.use('/api/v1', userRouter);
  // http:://localhost:3000/api/v1
  app.use('/api/v1', postRouter);
  // http:://localhost:3000/api/v1
  app.use('/api/v1', commentRouter);

  app.all('/*dummy', (req, res) => {
    return res.status(404).json({
      message: 'not found Handler'
    });
  });
};
