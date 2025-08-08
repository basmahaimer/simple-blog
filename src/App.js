// src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import HelloUser from './components/HelloUser';
import ArticleList from './components/ArticleList';
import ArticleDetails from './components/ArticleDetails';
import NvArticleForm from './components/NvArticleForm';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        {/* === NAVBAR === */}
        <header className="navbar">
          <h1 className="navbar-brand">SimpleBlog</h1>
          <nav className="navbar-nav">
            <NavLink to="/" end className={({ isActive }) => isActive ? 'active-link' : ''}>
              Accueil
            </NavLink>
            <NavLink to="/new" className={({ isActive }) => isActive ? 'active-link' : ''}>
              Nouvel Article
            </NavLink>
          </nav>
        </header>

        {/* === ROUTES === */}
        <main>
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
        </main>

        {/* === FOOTER === */}
        <footer className="footer">
          <p>© {new Date().getFullYear()} SimpleBlog. Tous droits réservés.</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
