const express = require('express');
const cors = require('cors');
const bugRoutes = require('./routes/bugRoutes');
const errorMiddleware = require('./middleware/error');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/bugs', bugRoutes);
app.use(errorMiddleware);

module.exports = app;
