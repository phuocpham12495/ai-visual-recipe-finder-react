import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import RecipeDetailsComponent from '../components/RecipeDetailsComponent';
import { ArrowLeft } from 'lucide-react';
import ErrorMessage from '../components/ErrorMessage';
import LoadingIndicator from '../components/LoadingIndicator';

const RecipeDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await axios.get(`http://localhost:3001/api/recipes/${id}`);
        setRecipe(response.data);
      } catch (err) {
        console.error(err);
        setError('Failed to load recipe details.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  return (
    <div>
      <button 
        className="btn btn-secondary" 
        onClick={() => navigate(-1)}
        style={{ marginBottom: '1.5rem' }}
      >
        <ArrowLeft size={20} /> Back
      </button>

      {isLoading ? (
        <LoadingIndicator text="Loading recipe..." />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : recipe ? (
        <RecipeDetailsComponent recipe={recipe} />
      ) : null}
    </div>
  );
};

export default RecipeDetailPage;
