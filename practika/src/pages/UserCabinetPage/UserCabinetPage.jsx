import { useLocation } from 'react-router-dom'; // Добавляем этот импорт
import ArticleCard from "../../Components/ArticleCard/ArticleCard"
import Header from "../../Components/Header/Header"
import UserData_Form from "../../Components/UserData_Form/UserData_Form"
import UserProfile_Buttons_Section from "../../Components/UserProfile_Buttons_Section/UserProfile_Buttons_Section"
import ArticlesScroller from "../../Components/ArticlesScroller/ArticlesScroller"
import "./UserCabinetPage.css"

function UserCabinetPage() {
  const location = useLocation();
  const currentUser = location.state?.user;
  const allArticlesFromState = location.state?.articles; 

  if (!currentUser || !allArticlesFromState) {
    return <div>Ошибка доступа. Пожалуйста, войдите в систему.</div>;
  }

  const userForDisplay = {
    ...currentUser,
    articles_id: currentUser.aritcles_id
  };
  return (
    <>
      <Header />
      <main>
         <div className="UserCabinet_Canvas">
            <div className="UserCabinet_First_Canvas">
               <UserData_Form user={userForDisplay}/>
               <UserProfile_Buttons_Section/>
            </div>
            <div className="UserCabinet_Article_Canvas">
            <h2>Опубликованные работы:</h2>
              
             <ArticlesScroller 
                articlesData={allArticlesFromState} 
                userArticleIds={userForDisplay.articles_id}
             />
          </div>
         </div>
      </main>
    </>
  )
}

export default UserCabinetPage;