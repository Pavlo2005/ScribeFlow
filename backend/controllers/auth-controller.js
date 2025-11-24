import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { nanoid } from 'nanoid';

import User from '../models/User.js';

import { HttpError } from '../helpers/index.js';

import { ctrlWrapper } from "../decorators/index.js";

const { JWT_SECRET } = process.env;

const createAuthToken = (userId) => {
  const payload = { id: userId };
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "23h" });
};

const signup = async (req, res) => {
  const { email, password, confirmPassword } = req.body;

  // Validate password and confirmPassword
  if (password !== confirmPassword) {
    throw HttpError(400, "Passwords do not match");
  }

  // Check if user with the given email already exists
  const existingUser = await User.findOne({ email });
  if (existingUser && existingUser.verify) {
    throw HttpError(409, "Email already in use");
  }

  // Hash password and create verification code
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create new user
  let newUser;
  if (existingUser && !existingUser.verify) {
    newUser = await User.findByIdAndUpdate(
      existingUser._id,
      {
        ...req.body,
        confirmPassword: undefined,
        password: hashedPassword,
      },
      { new: true }
    );
  } else {
    newUser = await User.create({ ...req.body, confirmPassword: undefined, password: hashedPassword });
  }

  // Create verification code
  const { _id: id } = newUser;
  const token = createAuthToken(id);

  res.status(201).json({
    name: newUser.name,
    email: newUser.email,
    token,
    requiresVerification: !newUser.verify,
  });
};

const signin = async (req, res) => {

    const { email, password } = req.body;

    // Find user by email in the database 
    const user = await User.findOne({ email });

    console.log(user);

    // If user not found, throw an error
    if (!user) {
        throw HttpError(401, 'Email or password is wrong');
    }

    // Compare provided password with stored hashed password
    const passwordCompare = await bcrypt.compare(password, user.password);
    if (!passwordCompare) {
        throw HttpError(401, 'Email or password is wrong');
    }

    // Check if user's email is verified
    if (!user.verify) {
        throw HttpError(401, 'Email not verified');
    }

    // Generate JWT token for the user
    const payload = { id: user._id };
    const token = createAuthToken(user._id);

    res.status(200).json({
        token,
        user: {
            email: user.email,
            name: user.name,
        },
    });
}

export default {
    signup: ctrlWrapper(signup),
    signin: ctrlWrapper(signin),
};