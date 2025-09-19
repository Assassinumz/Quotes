import React from 'react';


import Home from './screens/Home';
import Saved from './screens/Saved';
import { NativeRouter, Routes, Route, Link, useNavigate } from "react-router-native";

import './global.css';

function App() {
  return (
    <NativeRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/saved" element={<Saved />} />

      </Routes>
    </NativeRouter>
  );
}

export default App;
