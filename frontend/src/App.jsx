import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import RecipeDetailPage from './pages/RecipeDetailPage';
import { ChefHat } from 'lucide-react';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <header className="app-header">
          <h1 className="app-title">
            <ChefHat size={32} />
            AI Visual Recipe Finder
          </h1>
        </header>
        <main className="main-container">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/recipes/:id" element={<RecipeDetailPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
