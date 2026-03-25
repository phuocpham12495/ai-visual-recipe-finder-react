import React, { useRef, useState } from 'react';
import { UploadCloud, Image as ImageIcon } from 'lucide-react';

const ImageUploadComponent = ({ onFileSelect, onUpload, preview, isLoading }) => {
  const fileInputRef = useRef(null);
  const [isDragActive, setIsDragActive] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
       const file = e.target.files[0];
       validateAndSelect(file);
    }
  };

  const validateAndSelect = (file) => {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
    if (!validTypes.includes(file.type)) {
       alert("Invalid file type. Please select a JPG, PNG, or WEBP image.");
       return;
    }
    if (file.size > 5 * 1024 * 1024) { // 5MB limit
       alert("File is too large. Please select an image under 5MB.");
       return;
    }
    onFileSelect(file);
  }

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndSelect(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div 
        className={`upload-container ${isDragActive ? 'drag-active' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !isLoading && fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          style={{ display: 'none' }} 
          accept="image/jpeg, image/png, image/webp"
          disabled={isLoading}
        />
        
        {preview ? (
          <div>
             <img src={preview} alt="Preview" className="preview-image" />
             <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Click or drag a new image to replace</p>
          </div>
        ) : (
          <div>
            <UploadCloud size={64} className="upload-icon" />
            <h3 style={{ marginBottom: '0.5rem' }}>Drag & drop your image here</h3>
            <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>Or click to browse files (JPG, PNG, WEBP)</p>
          </div>
        )}
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1.5rem' }}>
        <button 
          className="btn" 
          onClick={onUpload} 
          disabled={!preview || isLoading}
          style={{ width: '100%', maxWidth: '300px' }}
        >
          {isLoading ? (
            <>
              <span className="loader-spinner"></span> Processing...
            </>
          ) : (
            <>
              <ImageIcon size={20} /> Identify Ingredients
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ImageUploadComponent;
