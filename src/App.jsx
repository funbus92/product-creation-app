import React, { useState } from 'react';
import ProductFormVanilla from './components/ProductFormVanilla';
import ProductFormWithLibrary from './components/ProductFormWithLibrary';
import './App.css';

function App() {
  const [activeVersion, setActiveVersion] = useState('vanilla');

  return (
    <div className="container">
      <div className="header">
        <h1>Product Creation Application</h1>
        <p>Create products using the API at api.oluwasetemi.dev</p>
      </div>

      <div className="version-selector">
        <button
          className={`version-button ${activeVersion === 'vanilla' ? 'active' : ''}`}
          onClick={() => setActiveVersion('vanilla')}
        >
          Without Form Library
        </button>
        <button
          className={`version-button ${activeVersion === 'library' ? 'active' : ''}`}
          onClick={() => setActiveVersion('library')}
        >
          With Form Library (React Hook Form + Yup)
        </button>
      </div>

      {activeVersion === 'vanilla' ? (
        <ProductFormVanilla />
      ) : (
        <ProductFormWithLibrary />
      )}
    </div>
  );
}

export default App;


