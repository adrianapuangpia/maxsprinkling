
import './App.css';



import { useEffect, useState } from 'react';


function App() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/images')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch images');
        return res.json();
      })
      .then(setImages)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="App">
      <h1>Landscaping Gallery</h1>
      {loading && <p>Loading images...</p>}
      {error && <p style={{color: 'red'}}>Error: {error}</p>}
      <div className="gallery-grid">
        {images.map((url, idx) => (
          <div className="gallery-item" key={idx}>
            <img src={url} alt={`Landscape ${idx + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
