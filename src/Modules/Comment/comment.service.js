import { CommentModel } from '../../DB/Models/comment.model.js';
import { UserModel } from '../../DB/Models/user.model.js';
import { PostModel } from '../../DB/Models/post.model.js';
import { Op } from 'sequelize';

export const createComments = async (req, res) => {
  try {
    const comments = await CommentModel.bulkCreate(req.body);

    return res.status(201).json({
      message: 'Comments created',
      comments
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const updateComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { userId, content } = req.body;

    const comment = await CommentModel.findByPk(commentId);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    if (comment.userId !== userId) {
      return res.status(403).json({ message: 'Not allowed' });
    }

    comment.content = content;
    await comment.save();

    return res.json({
      message: 'Comment updated',
      comment
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const findOrCreateComment = async (req, res) => {
  try {
    const { content, userId, postId } = req.body;

    const [comment, created] = await CommentModel.findOrCreate({
      where: { content, userId, postId },
      defaults: { content, userId, postId }
    });

    return res.json({
      message: created ? 'Created' : 'Found',
      comment
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const searchComments = async (req, res) => {
  try {
    const { word } = req.query;

    const result = await CommentModel.findAndCountAll({
      where: {
        content: {
          [Op.like]: `%${word}%`
        }
      }
    });

    return res.json({
      count: result.count,
      comments: result.rows
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getNewestComments = async (req, res) => {
  try {
    const { postId } = req.params;

    const comments = await CommentModel.findAll({
      where: { postId },
      order: [['createdAt', 'DESC']],
      limit: 3
    });

    return res.json(comments);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getCommentDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const comment = await CommentModel.findByPk(id, {
      include: [
        {
          model: UserModel,
          attributes: ['id', 'name']
        },
        {
          model: PostModel,
          attributes: ['id', 'title']
        }
      ]
    });

    return res.json(comment);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
