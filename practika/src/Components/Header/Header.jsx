import React, { useState, useEffect, Suspense } from 'react';
import "./Header.css"
import { NavLink, Link } from "react-router-dom"
import Button from "../Button/Button"
import classes from "../Button/Button.module.css"
import { logo_icon, search_icon, props1 } from "../Data/Index"
import SearchBar from '../SearchBar/SearchBar';



export default function Header() {

  const [inputValue, setInputValue] = useState('');
  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };



   return (
    <>
      <header>
        <div className="HeaderContainer">
          <Link to ="/">
            <div className="HeaderLogo">
              <div>
                  <img src={logo_icon} alt="logo" />
              </div>
              <div className="HeaderLogo_Text">
                <p>База знаний</p>
              </div>
            </div>
          </Link>
          <SearchBar className="SearchBar" />
          <div className="MakeArticleButton">
            <Button typeClass={classes.InfoButton}>
              <Link to="/create-article">
                <p>Написать статью</p>
              </Link>
            </Button>
          </div>
          <div className="CabinetButton">
            <Button typeClass={classes.ReadButton}>
              <Link to ="/verification">
                <p>Личный кабинет</p>
              </Link>
            </Button>
          </div>

        </div>

      </header>
    </>
  )
}