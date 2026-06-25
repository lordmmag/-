import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { articles } from '../Data/Articles/Articles';
import './SearchBar.css';

export default function SearchBar() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredArticles, setFilteredArticles] = useState([]);
  
  const navigate = useNavigate();

  const handleSearch = (event) => {
    const value = event.target.value;
    setSearchTerm(value);

    if (!value) {
      setFilteredArticles([]);
      return;
    }

    const filtered = articles.filter(article =>
      article.headerText.toLowerCase().includes(value.toLowerCase())
    );

    setFilteredArticles(filtered);
  };

  const handleSelectArticle = (selectedArticle) => {
    setSearchTerm(selectedArticle.headerText); 
    setFilteredArticles([]);
    
    navigate(`/article/${selectedArticle.id}`);
  };

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Поиск статей по названию..."
        value={searchTerm}
        onChange={handleSearch}
        className="search-input"
      />

      {/* Выпадающий список */}
      {filteredArticles.length > 0 && (
        <ul className="articles-list">
          {filteredArticles.map((article) => (
            <li
              key={article.id}
              onClick={() => handleSelectArticle(article)}
              className="article-item"
            >
              {article.headerText}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}