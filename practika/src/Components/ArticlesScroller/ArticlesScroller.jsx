import "./ArticlesScroller.css"
import ArticleCard from "../ArticleCard/ArticleCard"


export default function ArticlesScroller({ articlesData, userArticleIds }) {

   const filteredArticles = userArticleIds ? articlesData.filter(article =>
   userArticleIds.includes(article.article_id)
) : articlesData;

   return (
      <div className="Articles_Container">
         {articlesData && articlesData.length > 0 ? (
            filteredArticles.map((article) => (
               <ArticleCard key={article.id} article={article} />
            ))
         ) : (
            <p>Статей пока нет.</p>
         )}
      </div>
   )
}