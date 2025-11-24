import { Schema, model } from "mongoose";
import Joi from "joi";

import { handleSaveError, addUpdateSettings } from "./hooks.js";

// Regex patterns for validation
const emailRegexp = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
const passwordRegexp = /^(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
const phoneNumberRegexp = /^\+?\d{1,4}?[\s.-]?\(?\d+\)?[\s.-]?\d+[\s.-]?\d+$/;

// Mongoose schema for user validation
const userSchema = new Schema(
  {
    name: {
      firstName: {
        type: String,
        required: true,
      },
      lastName: {
        type: String,
        required: false,
      },
    },
    email: {
      type: String,
      match: emailRegexp,
      unique: true,
      required: true,
    },
    password: {
      type: String,
      match: passwordRegexp,
      required: true,
    },
    verify: {
      type: Boolean,
      default: false,
    },
    hashedVerificationCode: {
      type: String,
    },
    location: {
      type: String,
    },
    bio: {
      type: String,
      maxlength: 300,
    },
    avatar: {
      type: String,
    },
  },
  { versionKey: false, timestamps: true }
);

userSchema.post("save", handleSaveError);
userSchema.pre("findOneAndUpdate", addUpdateSettings);
userSchema.post("findOneAndUpdate", handleSaveError);

// Joi schemas for signup
export const signupSchema = Joi.object({
  name: Joi.object({
    firstName: Joi.string().required(),
    lastName: Joi.string().optional(),
  }).required(),
  email: Joi.string().pattern(emailRegexp).required(),
  password: Joi.string().pattern(passwordRegexp).required(),
  confirmPassword: Joi.string().pattern(passwordRegexp).required(),
});

// Joi schemas for signin
export const signinSchema = Joi.object({
  email: Joi.string().pattern(emailRegexp).required(),
  password: Joi.string().pattern(passwordRegexp).required(),
});

// Joi schema for email verification
export const userEmailSchema = Joi.object({
  email: Joi.string().pattern(emailRegexp).required(),
});

// Joi schema for user verification
export const userVerifySchema = Joi.object({
  verificationCode: Joi.string().required(),
});

const User = model("user", userSchema);

export default User;