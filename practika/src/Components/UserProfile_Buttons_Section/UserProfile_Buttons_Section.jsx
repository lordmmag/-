import Button from "../Button/Button"
import classes from "../Button/Button.module.css"
import { Link } from "react-router-dom"
import "./UserProfile_Buttons_Section.css"

export default function UserProfile_Buttons_Section() {
   return (
      <div className="UserProfile_Buttons_Section">
         <Button typeClass={classes.InfoButton}>
            <Link to ="/create-article">
               <p>Новая статья</p>
            </Link>
         </Button>
         <Button typeClass={classes.InfoButton}>
            <Link to = "/registration">
               <p>Личные сообщения <br /> (в разработке)</p>
            </Link>
         </Button>

      </div>

   )
}