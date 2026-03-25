import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2, Edit, Plus, X } from 'lucide-react';
import LoadingIndicator from '../components/LoadingIndicator';
import ErrorMessage from '../components/ErrorMessage';

const RecipesPage = () => {
  const [recipes, setRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '', instructions: '', image_url: '' });
  const [isGeneratingImg, setIsGeneratingImg] = useState(false);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const recipesPerPage = 5;

  const fetchRecipes = async () => {
    setIsLoading(true);
    try {
      const { data } = await axios.get('http://localhost:3001/api/recipes');
      setRecipes(data);
      setError('');
    } catch (err) {
      setError('Failed to load recipes');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCreateNew = () => {
    setEditingId(null);
    setFormData({ name: '', description: '', instructions: '', image_url: '' });
    setShowForm(true);
  };

  const handleEdit = (recipe) => {
    setEditingId(recipe.id);
    setFormData({
      name: recipe.name,
      description: recipe.description || '',
      instructions: recipe.instructions || '',
      image_url: recipe.image_url || ''
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this recipe?')) return;
    try {
      await axios.delete(`http://localhost:3001/api/recipes/${id}`);
      setRecipes(recipes.filter(r => r.id !== id));
    } catch (err) {
      alert('Failed to delete recipe');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name) return alert('Name is required');
    
    try {
      if (editingId) {
        await axios.put(`http://localhost:3001/api/recipes/${editingId}`, formData);
      } else {
        await axios.post('http://localhost:3001/api/recipes', formData);
      }
      setShowForm(false);
      fetchRecipes();
    } catch (err) {
      alert('Failed to save recipe');
    }
  };

  const handleGenerateImage = async () => {
    if (!formData.name) return alert('Please enter a Recipe Name first!');
    setIsGeneratingImg(true);
    try {
      const { data } = await axios.post('http://localhost:3001/api/generate-image', { prompt: formData.name });
      setFormData(prev => ({ ...prev, image_url: data.imageUrl }));
    } catch (err) {
      alert('Failed to generate image. Please try again.');
    } finally {
      setIsGeneratingImg(false);
    }
  };

  const renderForm = () => (
    <div style={{ backgroundColor: '#fff', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', marginBottom: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3>{editingId ? 'Edit Recipe' : 'Create New Recipe'}</h3>
        <button onClick={() => setShowForm(false)} className="btn btn-secondary" style={{ padding: '0.5rem' }}>
          <X size={20} />
        </button>
      </div>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Recipe Name</label>
          <input 
            type="text" name="name" value={formData.name} onChange={handleInputChange} 
            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd' }} 
            placeholder="e.g. Delicious Pasta" required
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Description</label>
          <input 
            type="text" name="description" value={formData.description} onChange={handleInputChange} 
            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd' }} 
            placeholder="Short description..."
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Image URL</label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input 
              type="text" name="image_url" value={formData.image_url} onChange={handleInputChange} 
              style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd' }} 
              placeholder="https://..."
            />
            <button type="button" onClick={handleGenerateImage} disabled={isGeneratingImg} className="btn btn-secondary" style={{ whiteSpace: 'nowrap' }}>
              {isGeneratingImg ? 'Generating...' : '✨ Generate AI Image'}
            </button>
          </div>
          {formData.image_url && (
            <img src={formData.image_url} alt="Preview" style={{ marginTop: '0.5rem', height: '100px', borderRadius: '8px', objectFit: 'cover' }} />
          )}
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Instructions (Line breaks allowed)</label>
          <textarea 
            name="instructions" value={formData.instructions} onChange={handleInputChange} 
            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd', minHeight: '100px', resize: 'vertical' }} 
            placeholder="Step 1...\nStep 2..."
          />
        </div>
        <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start', marginTop: '1rem' }}>
          {editingId ? 'Update Recipe' : 'Create Recipe'}
        </button>
      </form>
    </div>
  );

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem' }}>Recipe Manager</h2>
        {!showForm && (
          <button onClick={handleCreateNew} className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Plus size={20} /> Add Recipe
          </button>
        )}
      </div>

      {showForm && renderForm()}

      {isLoading ? (
        <LoadingIndicator text="Fetching recipes..." />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : recipes.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-light)' }}>
          No recipes found in the database.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
          {recipes.slice((currentPage - 1) * recipesPerPage, currentPage * recipesPerPage).map(recipe => (
            <div key={recipe.id} style={{ display: 'flex', alignItems: 'center', backgroundColor: '#fff', padding: '1rem', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
              <img 
                src={recipe.image_url || 'https://placehold.co/100x100?text=Food'} 
                alt={recipe.name} 
                style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', marginRight: '1rem' }} 
              />
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.2rem' }}>{recipe.name}</h3>
                <p style={{ margin: 0, color: 'var(--text-light)', fontSize: '0.9rem' }}>{recipe.description || 'No description available.'}</p>
                <small style={{ color: '#aaa', display: 'block', marginTop: '0.25rem' }}>ID: {recipe.id}</small>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <a 
                  href={`/recipes/${recipe.id}`} 
                  className="btn btn-primary" 
                  style={{ padding: '0.5rem 1rem', textDecoration: 'none', fontSize: '0.9rem' }}
                >
                  View Recipe
                </a>
                <button 
                  onClick={() => handleEdit(recipe)}
                  className="btn btn-secondary" 
                  style={{ padding: '0.5rem', backgroundColor: '#f1f2f6', color: '#2f3640', border: 'none' }}
                  title="Edit"
                >
                  <Edit size={18} />
                </button>
                <button 
                  onClick={() => handleDelete(recipe.id)}
                  className="btn btn-secondary" 
                  style={{ padding: '0.5rem', backgroundColor: '#ff7675', color: '#fff', border: 'none' }}
                  title="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}

          {/* Pagination Controls */}
          {recipes.length > recipesPerPage && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '1.5rem', gap: '1rem' }}>
              <button 
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="btn btn-secondary"
              >
                Previous
              </button>
              <span>Page {currentPage} of {Math.ceil(recipes.length / recipesPerPage)}</span>
              <button 
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(recipes.length / recipesPerPage)))}
                disabled={currentPage === Math.ceil(recipes.length / recipesPerPage)}
                className="btn btn-secondary"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RecipesPage;
