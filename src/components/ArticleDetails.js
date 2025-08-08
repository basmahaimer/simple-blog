import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const ArticleDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      setLoading(true);
      setError('');
      
      const localArticles = JSON.parse(localStorage.getItem("addedArticles")) || [];
      const localArticle = localArticles.find((a) => a.id.toString() === id);

      if (localArticle) {
        setArticle(localArticle);
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
        if (!response.ok) throw new Error("Erreur lors du chargement de l'article");
        const data = await response.json();
        setArticle(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [id]);

  if (loading) return <p>Chargement de l'article...</p>;
  if (error) return <p>Erreur : {error}</p>;
  if (!article) return <p>Article non trouvé.</p>;

  return (
    <div>
      <h2>{article.title}</h2>
      <p>{article.body}</p>
      <button className="btn-back" onClick={() => navigate('/')}>
        ← Retour à la liste
      </button>
    </div>
  );
};

export default ArticleDetails;
