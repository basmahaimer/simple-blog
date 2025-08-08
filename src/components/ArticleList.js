// src/components/ArticleList.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const ArticleList = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 15;

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) throw new Error(`Erreur HTTP ! Statut : ${response.status}`);
        const data = await response.json();

        const added = JSON.parse(localStorage.getItem("addedArticles")) || [];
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

  // Pagination calcul
  const indexOfLast = currentPage * articlesPerPage;
  const indexOfFirst = indexOfLast - articlesPerPage;
  const currentArticles = articles.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(articles.length / articlesPerPage);

  return (
    <div>
      <h2>Liste des Articles</h2>
      <div className="article-list-container">
        {currentArticles.map((article) => (
          <div key={article.id} className="article-preview">
            <h3>{article.title}</h3>
            <p>{article.body.substring(0, 100)}...</p>
            <Link to={`/articles/${article.id}`} className="btn-see-more">
              Voir plus
            </Link>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            className={currentPage === i + 1 ? "active-page" : ""}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ArticleList;
