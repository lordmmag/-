import "./ArticleCard_Body.css"

export default function ArticleCard_Body({article}) {
   return (
      <div className="ArticleCard_Body">
         <h2>{article.headerText}</h2>
         <img src={article.picture} className="ArticleCard_Picture" alt="" />
         <p>{article.descriptionText} </p>
      </div>
   )
}