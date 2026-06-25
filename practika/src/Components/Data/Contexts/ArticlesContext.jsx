
import { createContext, useState } from 'react';
import { articles as initialArticlesData } from '../Articles/Articles'; // Импортируем данные

export const ArticlesContext = createContext();

const generateId = (currentArticles) => {
 if (currentArticles.length === 0) return 1;
 return Math.max(...currentArticles.map(article => article.id)) + 1;
};

export function ArticlesProvider({ children }) {
  const [articles, setArticles] = useState(initialArticlesData);

  const addNewArticle = (newArticleData) => {
    const newArticle = {
      id: generateId(articles),
      ...newArticleData,
      likes_count: 0,
      shares_count: 0,
      comments_count: 0,
      picture: null, // Или задать картинку по умолчанию
      tags: Array.isArray(newArticleData.tags)
        ? newArticleData.tags
        : newArticleData.tags.split(',').map(tag => tag.trim()),
      articleCreateDate: new Date().toISOString(),
    };
    
    setArticles([newArticle, ...articles]);
  };

  return (
    <>
      <ArticlesContext.Provider value={{ articles, addNewArticle }}>
        {children}
      </ArticlesContext.Provider>
    </>
  );
}