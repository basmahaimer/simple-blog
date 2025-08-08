// src/components/NvArticleForm.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const NvArticleForm = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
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
    setSuccess('');

    const newArticle = {
      id: Date.now(),
      title,
      body,
      userId: 1,
    };

    try {
      const stored = JSON.parse(localStorage.getItem("addedArticles")) || [];
      stored.unshift(newArticle);
      localStorage.setItem("addedArticles", JSON.stringify(stored));

      await fetch('https://dummyjson.com/posts/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newArticle),
      });

      setSuccess("✅ Article publié avec succès !");
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      console.error(err);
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
      {success && <p className="success-message">{success}</p>}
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
