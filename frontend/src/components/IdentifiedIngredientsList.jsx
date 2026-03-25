import React from 'react';
import { Check } from 'lucide-react';

const IdentifiedIngredientsList = ({ ingredients }) => {
  return (
    <div className="card" style={{ marginTop: '2rem' }}>
      <h3 style={{ marginBottom: '1rem', fontSize: '1.4rem' }}>Identified Ingredients</h3>
      <div className="ingredients-list">
        {ingredients.map((ingredient, index) => (
          <div key={index} className="ingredient-tag">
            <Check size={16} />
            {ingredient}
          </div>
        ))}
      </div>
    </div>
  );
};

export default IdentifiedIngredientsList;
