const express = require('express');
const dotenv = require('dotenv');
// import express from 'expres'
const app = express();
const PORT = process.env.PORT || 4000;

app.get('/', (req, res) => {
	res.send('API is running...');
})

app.use(express.json())

app.listen(PORT, console.log('Server running on port ${PORT}'));