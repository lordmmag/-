import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from "../../Components/Header/Header";
import SuggestionList from "../../Components/SuggestionList/SuggestionList";
import ArticleCard_Header from "../../Components/ArticleCard/ArticleCard_header/ArticleCard_header";
import { articles as allArticlesData } from "../../Components/Data/Articles/Articles";
import ArticleParser from '../../Components/ArticleParser/ArticleParser';
import "./ArticlePage.css"

export default function ArticlePage() {
  const [currentArticle, setCurrentArticle] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      const foundArticle = allArticlesData.find(
        (article) => article.id === parseInt(id, 10)
      );
      
      setCurrentArticle(foundArticle);
    }
  }, [id]);

  if (!currentArticle) {
    return <div>Статья не найдена</div>; 
  }

  return (
    <>
      <Header />
      <div className='ArticlePage_Canvas'>
         <div className="Article_Canvas">
            <div className="Article">
               <div className='Article_Container'>
                  <div className='ArticleHeader_Container'>
                     <ArticleCard_Header article={currentArticle}/>
                     <div className='ArticleHeader_Tags'>
                        {currentArticle.tags.map((tag) => (
                           <p key={tag}>#{tag} </p> 
                        ))}
                     </div>
                  </div>

                  <div className='ArticleText_Container'>
                     <h1>{currentArticle.headerText}</h1>
                     <div className='ArticleImage_Container'>
                        <img src={currentArticle.picture} alt="" />
                     </div>
                     <ArticleParser text={currentArticle.text} />
                  </div>
               </div>
            </div>
            <div className='Comments'>

            </div>
         </div>
         
         <div className="Suggestion_Canvas">
            <SuggestionList className="SuggestionList" />
         </div>
      </div>
    </>
  )
}