import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';

// const express = require('express');
const app = express();

app.use(bodyParser.json());
dotenv.config();
const PORT = process.env.PORT || 8000;
const MONGO_URL = process.env.MONGO_URL;

mongoose.connect(MONGO_URL).then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => 
        console.log(`Server Started on PORT ${PORT}`));
}).catch((error) => console.log(error));

///Routes

app.listen(PORT, () => console.log(`Server Started on PORT ${PORT}`));