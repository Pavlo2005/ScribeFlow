import http from 'http';

import mongoose from 'mongoose';

import app from './app.js';

const { DB_HOST, DB_NAME, PORT=3000 } = process.env;

