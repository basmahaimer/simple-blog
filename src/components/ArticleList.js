import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const ArticleList = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);

        // Appels API
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) throw new Error(`Erreur HTTP ! Statut : ${response.status}`);
        const data = await response.json();

        // Récupère les articles du localStorage
        const added = JSON.parse(localStorage.getItem("addedArticles")) || [];

        // Combine localStorage + API
        setArticles([...added, ...data]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  if (loading) return <p>Chargement des articles...</p>;
  if (error) return <p>Erreur : {error}</p>;
  if (articles.length === 0) return <p>Aucun article à afficher.</p>;

  return (
    <div>
      <h2>Liste des Articles</h2>
      <div className="article-list-container">
        {articles.map((article) => (
          <div key={article.id} className="article-preview">
            <h3>{article.title}</h3>
            <p>{article.body.substring(0, 100)}...</p>
            <Link to={`/articles/${article.id}`}>Voir plus</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ArticleList;
