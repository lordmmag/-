import './App.css'
import { ArticlesProvider } from './Components/Data/Contexts/ArticlesContext'
import { Route, Routes, Router } from "react-router-dom"
import ArticlePage from "./pages/ArticlePage/ArticlePage"
import MainPage from "./pages/MainPage/MainPage"
import UserCabinetPage from "./pages/UserCabinetPage/UserCabinetPage"
import VerificationPage from './pages/VerificationPage/VerificationPage'
import CreateArticlePage from './pages/CreateArticlePage/CreateArticlePage'

export default function App() {

  return (
    <>
      <ArticlesProvider>
          <Routes>
            <Route path="/" element ={ <MainPage/> } />
            <Route path="/cabinet" element ={ <UserCabinetPage/> } />
            <Route path="/create-article" element={<CreateArticlePage />} /> 
            <Route path="/article/:id" element ={ <ArticlePage/> } />
            <Route path='/verification' element = { <VerificationPage/> }/>
            <Route path="*" element={ <div>404</div> } />
          </Routes>
      </ArticlesProvider>
    </>
  )
}

