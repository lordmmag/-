import "./SuggestionList.css"
import {SuggestionsList as SuggestionsData} from "../Data/Suggestions/Suggestions"

export default function SuggestionList({SuggestionsList = SuggestionsData}) {   
   return (
      <div className="SuggestionList_Section">
         <p><span>Топ-100 рационализаторских предложений</span></p>
         <hr />
         <ul>
            {SuggestionsList.map((suggestion) => {
            return( 
               <li key={suggestion.id}>
                  <div>
                     <p>{suggestion.id}.</p>
                  </div>
                  <div>
                     <p>{suggestion.text}</p>
                  </div>
               </li>
             )})} 
         </ul>
      </div>   
   )
}