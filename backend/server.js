import dotenv from 'dotenv';
dotenv.config("./.env");

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { connectDB } from './config/db.js';

const app = express();
const PORT = process.env.PORT;

app.use(helmet());

app.use(cors({
  origin: process.env.NODE_ENV === 'development' ? '*' : 'YOUR_FRONTEND_URL',
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req, res) => {
  res.status(200).json({ 
    message: 'Server is up and running!', 
    environment: process.env.NODE_ENV || 'development' 
  });
});

async function startServer() {
  await connectDB();
  
  app.listen(PORT, () => {
    console.log(`🚀 Server listening on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  });
}

startServer();