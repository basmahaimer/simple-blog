import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const NvArticleForm = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !body) {
      setError('Veuillez remplir tous les champs.');
      return;
    }

    setLoading(true);
    setError('');

    const newArticle = {
      id: Date.now(), // ID temporaire
      title,
      body,
      userId: 1,
    };

    try {
      // Sauvegarde dans localStorage
      const stored = JSON.parse(localStorage.getItem("addedArticles")) || [];
      stored.unshift(newArticle); // ajoute en haut
      localStorage.setItem("addedArticles", JSON.stringify(stored));

      // (Facultatif) Publication sur dummyjson.com
      await fetch('https://dummyjson.com/posts/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newArticle),
      });

      alert("✅ Article publié !");
      navigate('/');
    } catch (err) {
      console.error("Erreur publication :", err);
      setError("Erreur lors de la publication.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3>Publier un nouvel article</h3>
      {loading && <p>Publication en cours...</p>}
      {error && <p className="error-message">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Titre :</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="body">Contenu :</label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </div>
        <button type="submit" disabled={loading}>Publier</button>
      </form>
    </div>
  );
};

export default NvArticleForm;
