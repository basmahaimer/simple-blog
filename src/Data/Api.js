export const getArticles = async () => {
  const response = await fetch('https://dummyjson.com/posts?limit=10');
  const data = await response.json();
  return data.posts; // l’API retourne un objet avec "posts"
};
