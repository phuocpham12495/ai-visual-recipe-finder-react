import React from 'react';
import RecipeCard from './RecipeCard';

const RecipeSuggestionsList = ({ recipes }) => {
  return (
    <div style={{ marginTop: '2.5rem' }}>
      <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Suggested Recipes</h2>
      <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>
        Based on the ingredients we found, here's what you can make:
      </p>
      
      <div className="recipe-grid">
        {recipes.map(recipe => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};

export default RecipeSuggestionsList;
