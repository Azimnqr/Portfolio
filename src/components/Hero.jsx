import React from "react";
import avatar from "../assets/avatar.jpg";

function Hero({ lang }) {
  // Скролл функциясы
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero" id="hero">
      <img src={avatar} alt="Avatar" className="avatar" />
      <p>{lang === "KG" ? "Салам, мен" : "Привет, я"}</p>
      <h1>Азиза Авазбекова</h1>
      <h2>{lang === "KG" ? "Башталгыч Frontend-иштеп чыгуучу" : "Начинающий Frontend-разработчик"}</h2>

      <div className="buttons">
        <button onClick={() => scrollToSection("contacts")}>
          {lang === "KG" ? "Байланыш" : "Контакты"}
        </button>
        <button onClick={() => scrollToSection("projects")}>
          {lang === "KG" ? "Проекттерди карап чыгуу" : "Посмотреть проекты"}
        </button>
      </div>
    </section>
  );
}

export default Hero;
