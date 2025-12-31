const express = require('express');
require('dotenv').config();

const authRoutes = require('./routes/auth.routes');
const TodoRoutes = require('./routes/todo.routes');

const app = express();

app.use(express.json())

app.use('/api/auth', authRoutes);
app.use('/api/todos', TodoRoutes);

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ msg:err.message || 'Server wrong!' });
});

const  PORT = process.env.PORT || 8001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});