import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';
import bcrypt from 'bcryptjs';

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        regNo: user.regNo,
        role: user.role,
        token: generateToken(user._id),
        success: true,
      });
    } else {
      res.status(401);
      throw new Error('Invalid email or password');
    }
  } catch (error) {
    next(error);
  }
};
const registerUser = async (req, res) => {
  try {
    const { name, regNo, email, password } = req.body;

    const existingUser = await User.findOne({
      $or: [{ email }, { regNo }],
    });

    if (existingUser) {
      return res.status(400).json({
        message: 'Email or RegNo already exists',
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      regNo,
      email,
      password: hashedPassword,
      role: 'student',
    });

    await newUser.save();

    res.status(201).json({
      message: 'User registered successfully',
    });

  } catch (error) {
    res.status(500).json({
      message: 'Server error',
    });
  }
};

// @desc    Get all registered students
// @route   GET /api/auth/students
// @access  Private/Admin
const getAllStudents = async (req, res, next) => {
  try {
    const students = await User.find({ role: 'student' })
      .select('-password')
      .sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all registered users (excluding admins)
// @route   GET /api/auth/users
// @access  Private/Admin
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({ role: { $ne: 'admin' } })
      .select('-password')
      .sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    next(error);
  }
};

export { loginUser, registerUser, getAllStudents, getAllUsers };
