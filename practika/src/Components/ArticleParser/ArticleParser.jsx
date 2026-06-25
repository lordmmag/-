import React from 'react';

export default function ArticleParser({ text }) {
  if (!text) return null;

  const lines = text.split('\n');
  const renderedLines = lines.map((line, index) => {
    const trimmedLine = line.trim();

    if (trimmedLine === '') {
      return <br key={index} />;
    }

    if (trimmedLine.toUpperCase() === trimmedLine && trimmedLine.length < 100) {
      return <h2 key={index}>{trimmedLine}</h2>;
    }

    if (trimmedLine.endsWith(':')) {
      return <h2 key={index}>{trimmedLine}</h2>;
    }

    if (trimmedLine.startsWith('Заголовок:')) {
      const title = trimmedLine.replace('Заголовок:', '').trim();
      return <h1 key={index}>{title}</h1>;
    }

    if (trimmedLine.startsWith('Подзаголовок:')) {
      const subtitle = trimmedLine.replace('Подзаголовок:', '').trim();
      return <h2 key={index}>{subtitle}</h2>;
    }

    return <p key={index}>{trimmedLine}</p>;
  });

  return <div className="article-content">{renderedLines}</div>;
}