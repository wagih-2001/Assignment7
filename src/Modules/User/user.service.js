import { UserModel } from '../../DB/Models/index.js';

export const signup = async (req, res) => {
  try {
    const { email } = req.body;

    const isExist = await UserModel.findOne({ where: { email } });

    if (isExist) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const user = UserModel.build(req.body);
    await user.save();

    return res.status(201).json({
      message: 'user added successfully',
      user
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const upsertUser = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await UserModel.upsert(
      { id, ...req.body },
      { validate: false }
    );

    return res.json({ message: 'User updated successfully', result });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getByEmail = async (req, res) => {
  try {
    const { email } = req.query;

    const user = await UserModel.findOne({
      where: { email }
    });

    return res.json(user);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await UserModel.findByPk(id, {
      attributes: { exclude: ['role'] }
    });

    return res.json(user);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await UserModel.findAll();

    return res.status(200).json({
      message: 'get all users',
      users
    });
  } catch (error) {
    return res.status(500).json({ message: 'internal server error' });
  }
};
