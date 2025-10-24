import express from 'express';
import { PORT, MONGO_URL } from './config.js';
import mongoose from 'mongoose';
import { Book } from './models/bookModel.js';
import bookRoutes from './routes/bookRoutes.js'
import cors from 'cors';


const app = express();

//Middleware for parsing the request from body
app.use(express.json());

//Middleware for handling CORS policy
//Option-1: Allow all origins
app.use(cors())
//Option-2: Allow specific origin
// app.use(cors({
//     origin: 'http://localhost:3000',
//     methods: ['GET', 'POST', 'PUT', 'DELETE'],
//     allowedHeaders: ['Content-Type']
// }))


app.get('/', (req, res) => {
    res.send("Welcome Brother!")
})

app.use('/books', bookRoutes)

mongoose.connect(MONGO_URL)
.then(() => {
    console.log("Connected to MongoDB");

    app.listen(PORT, () => {
        console.log("Server is running");
    });
})
.catch((error) => {
    console.error('MongoDB connection error :', error);
})