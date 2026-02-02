const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

// Import Routes
const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const aiRoutes = require('./routes/aiRoutes');

const app = express();

app.use(cors({
  origin: [
    'http://localhost:5173',                  
    'https://projectdesigns.vercel.app' 
  ],
  credentials: true
}));

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev')); // Logger
app.use(express.json());

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/ai', aiRoutes);


// Default Route
app.get('/', (req, res) => res.json({ message: 'Architect-AI API Running' }));

module.exports = app;