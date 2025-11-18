import express from 'express';

import {authUser} from "./controllers/userController.js" 
const authRouter = express.Roteador(); authRouter.post("/login", authUser);
app.use('/api/auth', authRouter)

