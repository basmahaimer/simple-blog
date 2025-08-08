import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import HelloUser from './components/HelloUser';
import ArticleList from './components/ArticleList';
import ArticleDetails from './components/ArticleDetails';
import NvArticleForm from './components/NvArticleForm';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <header className="navbar">
          <h1 className="navbar-brand">SimpleBlog</h1>
          <nav className="navbar-nav">
            <Link to="/">Accueil</Link>
            <Link to="/new">Nouvel Article</Link>
          </nav>
        </header>

        <Routes>
          <Route
            path="/"
            element={
              <>
                <HelloUser />
                <ArticleList />
              </>
            }
          />
          <Route path="/articles/:id" element={<ArticleDetails />} />
          <Route path="/new" element={<NvArticleForm />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
