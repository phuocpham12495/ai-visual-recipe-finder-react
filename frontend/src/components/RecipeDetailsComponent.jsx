import React from 'react';
import { Clock, Users, ChefHat } from 'lucide-react';

const RecipeDetailsComponent = ({ recipe }) => {
  if (!recipe) return null;

  return (
    <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
      <img 
        src={recipe.image_url} 
        alt={recipe.name} 
        style={{ width: '100%', height: '350px', objectFit: 'cover' }}
      />
      
      <div style={{ padding: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>
          {recipe.name}
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-light)', marginBottom: '2rem' }}>
          {recipe.description}
        </p>
        
        <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', paddingBottom: '2rem', borderBottom: `1px solid var(--border-color)` }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-light)' }}>
             <Clock size={24} /> <span>30 mins</span>
           </div>
           <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-light)' }}>
             <Users size={24} /> <span>2 servings</span>
           </div>
           <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-light)' }}>
             <ChefHat size={24} /> <span>Easy</span>
           </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(250px, 1fr) 2fr', gap: '3rem' }}>
          {/* Ingredients block */}
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Ingredients</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {recipe.ingredients?.map((ing, idx) => (
                <li key={idx} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  padding: '0.8rem 0',
                  borderBottom: `1px solid var(--border-color)`
                }}>
                  <span style={{ fontWeight: '500', textTransform: 'capitalize' }}>{ing.name}</span>
                  <span style={{ color: 'var(--text-light)' }}>{ing.quantity} {ing.unit !== 'pcs' ? ing.unit : ''}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions block */}
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Instructions</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {recipe.instructions?.map((step, idx) => {
                const stepText = step.replace(/^\d+\.\s*/, '');
                if (!stepText.trim()) return null;
                return (
                  <div key={idx} style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ 
                      minWidth: '32px', 
                      height: '32px', 
                      borderRadius: '50%', 
                      backgroundColor: 'rgba(255,107,107,0.1)',
                      color: 'var(--primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 'bold'
                    }}>
                      {idx + 1}
                    </div>
                    <p style={{ marginTop: '0.2rem', fontSize: '1.1rem' }}>{stepText}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetailsComponent;
