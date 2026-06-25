import "./ArticleCard_Header.css"
import Button from "../../Button/Button";
import classes from "../../Button/Button.module.css"

export default function ArticleCard_Header({article}) {
   
   const dateObject = new Date(article.articleCreateDate);
   const formattedDate = dateObject.toString() !== "Invalid Date" ?
      new Intl.DateTimeFormat('ru-RU', {
         day: 'numeric',
         month: 'long',
         year: 'numeric',
         hour: '2-digit',
         minute: '2-digit'
      }).format(dateObject) :
      "Дата не указана";

   return (
      <div className="ArticleCard_Header">
            <div className="ArticleCard_Info">
               <img src={article.avatar || "default-avatar.png" } alt="Аватар" />
               <div className="ArticleCard_Info_Container">
                     <p><strong>{article.user}</strong></p>
                  <div>
                     <p>{article.profession}</p>
                     <p>{formattedDate}</p>
                  </div>
               </div>
            </div> 
         <Button typeClass={classes.InfoButton}><p>{article.sphere}</p></Button>
      </div>
   )
}