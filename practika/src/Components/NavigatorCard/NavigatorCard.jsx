import "./NavigatorCard.css"
import { useState } from "react";
import { articlesStat as defaultArticlesData} from "../Data/Articles/ArticlesStat";

export default function NavigatorCard({ articlesStat = defaultArticlesData }) {
   const [selectedOption, setSelectedOption] = useState('');
   const handleChange = (choice) => {
      setSelectedOption(choice.target.value);
   }
      
   const spheres = articlesStat?.SpheresList || []; 
   const counts = articlesStat?.articlesCount || [];
   const sphereKeyMap = articlesStat.sphereKeyMap;

   return (
      <div className="NavigatorCard">
         <h3>Все статьи</h3>
         <hr />
         <div className="NavigatorCard_Spheres">
                  {spheres.map((sphere, index) => {
                     const key = sphereKeyMap[sphere];
                     const count = counts[key];
                     return <p key={index}>{sphere} <span>:{count}</span></p>;
                  })}
         </div>
         <hr />
         <div className="CategoryFilter">
            <select value={selectedOption} onChange={handleChange}>
               <option value="">Всё подряд</option>
               {spheres.map((sphere) => (
                  <option key={sphere} value={sphereKeyMap[sphere]}>
                     {sphere}
                  </option>
               ))}
            </select>
         </div>
      </div>
   )
}