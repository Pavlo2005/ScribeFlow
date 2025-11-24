import express from 'express';

import authController from '../controllers/auth-controller.js';

import { isEmptyBody } from '../middlewares/index.js';
import { validateBody } from '../decorators/index.js';

import {
  signupSchema,
  signinSchema
} from "../models/User.js";

const authRouter = express.Router();

authRouter.post(
  '/signup',
  isEmptyBody,
  validateBody(signupSchema),
  authController.signup
);

authRouter.post(
  '/signin',
  isEmptyBody,
  validateBody(signinSchema),
  authController.signin
);

export default authRouter;
