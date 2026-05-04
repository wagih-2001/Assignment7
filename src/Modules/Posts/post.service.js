import { PostModel } from '../../DB/Models/post.model.js';
import { UserModel } from '../../DB/Models/user.model.js';
import { CommentModel } from '../../DB/Models/comment.model.js';
import { Sequelize } from 'sequelize';

export const createPost = async (req, res) => {
  try {
    const post = PostModel.build(req.body);
    await post.save();

    return res.status(201).json({
      message: 'Post created successfully',
      post
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const deletePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const { userId } = req.body;

    const post = await PostModel.findByPk(postId);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // ownership check
    if (post.userId !== userId) {
      return res
        .status(403)
        .json({ message: 'You are not authorized to delete this post. ' });
    }

    await post.destroy();

    return res.json({ message: 'Post deleted.' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getPostDetails = async (req, res) => {
  try {
    const posts = await PostModel.findAll({
      attributes: ['id', 'title'],
      include: [
        {
          model: UserModel,
          attributes: ['id', 'name']
        },
        {
          model: CommentModel,
          attributes: ['id', 'content']
        }
      ]
    });

    return res.json(posts);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getPostsCommentCount = async (req, res) => {
  try {
    const posts = await PostModel.findAll({
      attributes: [
        'id',
        'title',
        [Sequelize.fn('COUNT', Sequelize.col('Comments.id')), 'commentsCount']
      ],
      include: [
        {
          model: CommentModel,
          attributes: []
        }
      ],
      group: ['Post.id']
    });

    return res.json(posts);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
