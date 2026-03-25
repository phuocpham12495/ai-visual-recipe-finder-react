import React from 'react';
import { useNavigate } from 'react-router-dom';

const RecipeCard = ({ recipe }) => {
  const navigate = useNavigate();

  return (
    <div className="card recipe-card" onClick={() => navigate(`/recipes/${recipe.id}`)}>
      <img src={recipe.image_url} alt={recipe.name} className="recipe-card-img" />
      <div className="recipe-card-content">
        <h3 className="recipe-card-title">{recipe.name}</h3>
        {recipe.match_count && (
          <span className="recipe-match-badge">
            {recipe.match_count} ingredient{recipe.match_count > 1 ? 's' : ''} matched
          </span>
        )}
      </div>
    </div>
  );
};

export default RecipeCard;
