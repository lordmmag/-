import "./ArticleCard_Footer.css"
import { Link } from "react-router-dom"
import Button from "../../Button/Button"
import classes from "../../Button/Button.module.css"
import { like_icon, share_icon, comment_icon } from "../../Data/Index";

export default function ArticleCard_Buttons_Section({article}) {
   return (
      <div className="ArticleCard_Buttons_Section">
         <Button typeClass={classes.ReadButton} >
            <Link to={`/article/${article.id}`}>
               <p>Читать</p>
            </Link>
         </Button>
         <div>
            <Button typeClass={classes.IconButton}><img src={like_icon} alt="Like" /></Button>
            <p>{article.likes_count}</p>
         </div>
         <div>
            <Button typeClass={classes.IconButton}><img src={share_icon} alt="Share" />
            </Button>
            <p>{article.shares_count}</p>
         </div>
         <div>
            <Button typeClass={classes.IconButton}>
               <Link to={`/article/${article.id}`}>
                  <img src={comment_icon} alt="Comment" />
               </Link>
            </Button>
            <p>{article.comments_count}</p>
         </div>
      </div>
   )
}
