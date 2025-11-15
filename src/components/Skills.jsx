import React from "react";

function Skills({ lang }) {
  return (
    <section className="skills" id="skills">
      <h2>{lang === "KG" ? "Көндүмдөр" : "Навыки"}</h2>
      <ul>
        <li>HTML / CSS / JavaScript</li>
        <li>React / React Router / Vite</li>
        <li>Responsive Design</li>
        <li>Git / GitHub</li>
        <li>Figma</li>
        <li>Canva</li>
      </ul>
    </section>
  );
}

export default Skills;
