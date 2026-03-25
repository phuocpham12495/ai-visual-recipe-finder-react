import React, { useState } from 'react';
import axios from 'axios';
import ImageUploadComponent from '../components/ImageUploadComponent';
import IdentifiedIngredientsList from '../components/IdentifiedIngredientsList';
import RecipeSuggestionsList from '../components/RecipeSuggestionsList';
import ErrorMessage from '../components/ErrorMessage';
import LoadingIndicator from '../components/LoadingIndicator';

const HomePage = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [identifiedIngredients, setIdentifiedIngredients] = useState([]);
  const [suggestedRecipes, setSuggestedRecipes] = useState([]);
  const [error, setError] = useState('');

  const handleFileChange = (selectedFile) => {
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setError('');
    setIdentifiedIngredients([]);
    setSuggestedRecipes([]);
  };

  const handleUpload = async () => {
    if (!file) return;

    setIsLoading(true);
    setError('');
    
    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await axios.post('http://localhost:3001/api/upload-image', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const data = response.data;
      if (data.success) {
        setIdentifiedIngredients(data.identifiedIngredients || []);
        setSuggestedRecipes(data.suggestedRecipes || []);
        if (data.identifiedIngredients.length === 0) {
           setError('No clear ingredients found, please try another image.');
        }
      } else {
        setError(data.error || 'Failed to identify ingredients.');
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'An error occurred while uploading the image.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="home-page">
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>What's in your fridge?</h2>
        <p style={{ color: 'var(--text-light)' }}>Upload a photo of your ingredients and we'll suggest recipes for you.</p>
      </div>

      <ImageUploadComponent 
        onFileSelect={handleFileChange} 
        onUpload={handleUpload}
        preview={preview}
        isLoading={isLoading}
      />

      {isLoading && (
        <LoadingIndicator text="Identifying ingredients and searching recipes..." />
      )}

      {error && <ErrorMessage message={error} />}

      {identifiedIngredients.length > 0 && (
        <IdentifiedIngredientsList ingredients={identifiedIngredients} />
      )}

      {suggestedRecipes.length > 0 && (
        <RecipeSuggestionsList recipes={suggestedRecipes} />
      )}
      
      {!isLoading && !error && identifiedIngredients.length > 0 && suggestedRecipes.length === 0 && (
        <div style={{ textAlign: 'center', margin: '3rem 0', color: 'var(--text-light)' }}>
          <h3>No recipes found with these ingredients.</h3>
        </div>
      )}
    </div>
  );
};

export default HomePage;
