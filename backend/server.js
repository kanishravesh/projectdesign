const dotenv = require('dotenv');
const path = require('path');


const envPath = path.resolve(__dirname, '../.env');
dotenv.config({ path: envPath });


if (!process.env.GEMINI_API_KEY) {
  console.error("CRITICAL ERROR: GEMINI_API_KEY is missing from .env!");
  process.exit(1);
}


const express = require('express');
const connectDB = require('./src/config/db');
const app = require('./src/app');


connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`AI Service: Active`);
});