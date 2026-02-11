import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AddQuote from './pages/AddQuote';
import './index.css';

function App() {
  return (
    <Router>
      <header>
        <h1 style={{ margin: 0, padding: '1rem' }}>Random Quote Generator</h1>
        <Navbar />
      </header>
      <main style={{ padding: '1rem' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddQuote />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
