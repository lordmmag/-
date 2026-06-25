import "./ArticleCard.css"
import ArticleCard_Header from "./ArticleCard_header/ArticleCard_header";
import ArticleCard_Body from "./ArticleCard_Body/ArticleCard_Body";
import ArticleCard_Buttons_Section from "./ArticleCard_Footer/ArticleCard_Footer";


export default function ArticleCard({ article } ) {

   if (!article) {
      return  console.log("Статья не пришла");
   }
   return (
         <div className="ArticleCard" >
            <div className="ArticleCard_Container">
               <ArticleCard_Header article={article}/>
               <ArticleCard_Body article={article}/>
               <ArticleCard_Buttons_Section article={article}/>
            </div>
         </div>
   )
}