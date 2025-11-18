import { Route, BrowserRouter, Routes } from "react-router-dom";
import './App.css';
import React from 'react'
import express from 'express';
import authUser from '../controllers/authUser'

const HomeScreen = () => <div>Home</div>
const ProductScreen = () => <div>Product A</div>
const authRouter = express.Roteador(); authRouter.post("/login", authUser);


    const App = () => (
      <BrowserRouter>
      <Routes>
      <Route path='/' component={HomeScreen} exact />
      <Route path='/product/:id' component={ProductScreen} />
      <Route path='/api/auth' component={authRouter}/>
      <Route apath='/login' component={authUser}/>
      </Routes>
      </BrowserRouter>
);
App.use('/api/auth', authRouter)
authRouter.post("/login", authUser);

export default App;