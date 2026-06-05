import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import Login from './pages/login';
import Dashboard from './pages/dashboard';
import SideBar from './components/sideBar';
import Layout from './components/layout';
import ChatArea from './pages/chat';

function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<div>Home Page</div>} />
        <Route path="/login" element={<Login/>} />
        <Route element= {<Layout/>}>
          <Route path='/dashboard' element={<Dashboard/>} />
          <Route path='/chat' element={<ChatArea/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
