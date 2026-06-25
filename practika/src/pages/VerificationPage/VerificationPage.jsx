import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import Button from "../../Components/Button/Button";
import classes from "../../Components/Button/Button.module.css";
import "./VerificationPage.css";
import { Link } from 'react-router-dom';

export default function VerificationPage() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  
  const handleLogin = async () => {
    try {
      const userDataModule = await import("../../Components/Data/Users/UserList");
      const usersArray = userDataModule.Users;

      const user = usersArray.find(u => u.login === login);

      if (user && user.password === password) {

        const articlesModule = await import("../../Components/Data/Articles/Articles");
        const allArticles = articlesModule.articles;

        navigate('/cabinet', { state: { user: user, articles: allArticles } });
      } else {
        alert('Неверный логин или пароль');
      }
    } catch (error) {
      console.error("Ошибка:", error);
      alert("Произошла ошибка.");
    }
  };

  return (
    <div className="VerificationPage_Body">
      <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
        
        <div className="Verification_Form">
          <div className="Verification_Form_Header">
            <h2>Вход в аккаунт</h2>
          </div>

          <div className="Verification_Form_Body">
            <div>
              <h2>Логин</h2>
              <input
                type="text"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
                placeholder="Введите ваш логин"
              />
            </div>
            <div>
              <h2>Пароль</h2>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Введите пароль"
              />
            </div>
          </div>

          <div className="Verification_Form_Footer">
            <Button typeClass={classes.InfoButton} onClick={handleLogin}>
               <p>Войти</p>
            </Button>
            
            <Button typeClass={classes.IconButton}>
               <Link to="/registration">
                  <p>Зарегистрироваться</p>
               </Link>
            </Button>
         </div>
        </div>
      </form>
    </div>
  )
}