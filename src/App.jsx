
import React from "react"
import Login from "./comp/Login.jsx"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Register from "./comp/Register.jsx"
import Home from "./comp/Home.jsx"

function App() {

  return (
   <div>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login/>} >Login</Route>
        <Route path="/register" element={<Register/>} >Register</Route>
        <Route path="/home" element={<Home/>} >Register</Route>
      </Routes>
    </BrowserRouter>
   </div>
  )
}

export default App
