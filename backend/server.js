import http from 'http';

import mongoose from 'mongoose';

import app from './app.js';

const { DB_HOST, DB_NAME, PORT=3000 } = process.env;

const connectOptions = DB_NAME ? { dbName: DB_NAME } : {};

console.log('Connecting to MongoDB...');
console.log('DB_HOST:', DB_HOST);
console.log('DB_NAME:', DB_NAME);

mongoose.connect(DB_HOST, connectOptions)
  .then(()=> {
    console.log('Database connection successful');
    app.listen(PORT, () => {
      console.log(`Server running. Use our API on port: http://localhost:${PORT}`)
    })
  })
  .catch(error => {
    console.log('Database connection error:', error.message);
    process.exit(1);
  })
