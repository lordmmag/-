import Header from "../../Components/Header/Header"
import { SuggestionsList } from "../../Components/Data/Suggestions/Suggestions"
import NavigatorCard from "../../Components/NavigatorCard/NavigatorCard"
import SuggestionList from "../../Components/SuggestionList/SuggestionList"
import ArticlesScroller from "../../Components/ArticlesScroller/ArticlesScroller"
import { articles as allArticles } from "../../Components/Data/Articles/Articles"
import "./MainPage.css"

export default function MainPage() {
   
   return (
      <>
         <Header />
         <main>
            <div className="MainPage_Canvas">
               <div className="ArticleCanvas">
                  <NavigatorCard className= "NavigatorCard"/>
                  <ArticlesScroller articlesData={allArticles} className= "ArticlesScroller"/>
               </div>

               <div className="Suggestion_Canvas">
                  <SuggestionList/>
               </div>
               
            </div>
         </main>
      </>
   )
}