import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import RecipeDetailPage from './pages/RecipeDetailPage';
import RecipesPage from './pages/RecipesPage';
import { ChefHat, Database } from 'lucide-react';
import { Link } from 'react-router-dom';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <header className="app-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <h1 className="app-title" style={{ margin: 0 }}>
              <ChefHat size={32} />
              AI Visual Recipe Finder
            </h1>
          </Link>
          <nav>
            <Link to="/recipes" className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Database size={20} /> Manage Recipes
            </Link>
          </nav>
        </header>
        <main className="main-container">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/recipes" element={<RecipesPage />} />
            <Route path="/recipes/:id" element={<RecipeDetailPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
