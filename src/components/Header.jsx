import React from "react";

function Header({ theme, toggleTheme, lang, setLang }) {
  return (
    <header>
      <div className="logo">PORTFOLIO</div>
      <nav>
        <a href="#hero">{lang === "KG" ? "Башкы" : "Главная"}</a>
        <a href="#about">{lang === "KG" ? "Мен жөнүндө" : "Обо мне"}</a>
        <a href="#skills">{lang === "KG" ? "Көндүмдөр" : "Навыки"}</a>
        <a href="#projects">{lang === "KG" ? "Проекттер" : "Проекты"}</a>
        <a href="#contacts">{lang === "KG" ? "Байланыш" : "Контакты"}</a>
      </nav>
      <div className="header-buttons">
        <button onClick={toggleTheme}>{theme === "light" ? "🌙" : "☀️"}</button>
        <button className={lang === "KG" ? "active" : ""} onClick={() => setLang("KG")}>KG</button>
        <button className={lang === "RU" ? "active" : ""} onClick={() => setLang("RU")}>RU</button>
      </div>
    </header>
  );
}

export default Header;
