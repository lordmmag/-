import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import Button from "../../Components/Button/Button";
import classes from "../../Components/Button/Button.module.css";
import "./CreateArticlePage.css";

import { ArticlesContext } from '../../Components/Data/Contexts/ArticlesContext';

export default function CreateArticlePage() {
  const navigate = useNavigate();
  
  const { addNewArticle } = useContext(ArticlesContext); 

  const [headerText, setHeaderText] = useState('');
  const [descriptionText, setDescriptionText] = useState('');
  const [text, setText] = useState('');
  const [tags, setTags] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!headerText || !text) {
      alert("Заголовок и текст статьи обязательны!");
      return;
    }

    addNewArticle({
      headerText,
      descriptionText,
      text,
      tags: tags, 
      user: "Автор", 
      profession: "Маркетолог",
      sphere: "IT"
    });

    setHeaderText('');
    setDescriptionText('');
    setText('');
    setTags('');

    navigate('/');
    alert("Статья успешно создана!");
  };

  return (
    <div className="NewArticlePage">
      <div className='ArticleForm'>
         <div className='ArticleForm-Header'>
            <h2><strong>Создать новую статью</strong></h2>
         </div>
         <div className='ArticleForm-Body'>
            <form onSubmit={handleSubmit} className="NewArticle_Form">
               <div>
                  <label htmlFor="header">Заголовок:</label>
                  <input
                     type="text"
                     id="header"
                     value={headerText}
                     onChange={(e) => setHeaderText(e.target.value)}
                     placeholder="Введите заголовок статьи"
                     required
                  />
               </div>
               <div>
                  <label htmlFor="content">Текст статьи:</label>
                  <textarea
                     id="content"
                     value={text}
                     onChange={(e) => setText(e.target.value)}
                     placeholder="Начните писать здесь..."
                     rows="8"
                     required
                  ></textarea>
               </div>
               <div>
                  <label htmlFor="tags">Теги (через запятую):</label>
                  <input
                     type="text"
                     id="tags"
                     value={tags}
                     onChange={(e) => setTags(e.target.value)}
                     placeholder="например, react, javascript"
                  />
               </div>
            </form>
         </div>
         <div className='ArticleForm-Footer'>
            <Button typeClass={classes.InfoButton} type="submit">
               <Link to="/">            
                  <p>Опубликовать статью</p>
               </Link>
            </Button>
         </div>
      </div>
    </div>
  );
}