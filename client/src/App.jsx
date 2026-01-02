import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import PrivateRoute from "./components/PrivateRoute";
import Notes from "./pages/Notes";
import Start from "./pages/Start";
import Register from "./pages/Register";
import { Toaster } from "react-hot-toast";


function App() {
  return (
    
    <Router>
      <Routes>
        <Route path="/" element={<Start/>} />
        <Route path="/register" element={<Register/>} />
        
        <Route path="/login" element={<Login />} />
         <Route
          path="/notes"
          element={
            <PrivateRoute>
              <Notes />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;


