import React from "react";
import project1Img from "../assets/1.png";
import project2Img from "../assets/2.png";
import project3Img from "../assets/3.png";
import project4Img from "../assets/4.png";
import project5Img from "../assets/5.png";
import project6Img from "../assets/6.png";
import project7Img from "../assets/7.png";
import project8Img from "../assets/8.png";

const projectsData = [
    {
        id: 1,
        titleKG: "Ветеринардык центр",
        titleRU: "Ветеринарный центр",
        img: project1Img,
        github: "https://github.com/username/vet-center",
    },
    {
        id: 2,
        titleKG: "FOOD_MENU",
        titleRU: "Интернет-магазин FOOD_MENU",
        img: project2Img,
        github: "https://github.com/username/food-menu",
    },
    {
        id: 3,
        titleKG: "WebTech",
        titleRU: "Приложение WebTech",
        img: project3Img,
        github: "https://github.com/username/webtech-todo",
    },
    {
        id: 4,
        titleKG: "WEATHER",
        titleRU: "Приложение WEATHER",
        img: project4Img,
        github: "https://github.com/username/weather-app",
    },
    {
        id: 5,
        titleKG: "ДААМ TIME",
        titleRU: "Сайт ресторана ДААМ TIME",
        img: project5Img,
        github: "https://github.com/username/daam-time",
    },
    {
        id: 6,
        titleKG: "Dude Shape",
        titleRU: "Фитнес приложение Dude Shape",
        img: project6Img,
        github: "https://github.com/username/dude-shape",
    },
    {
        id: 7,
        titleKG: "Mamon",
        titleRU: "Приложение Mamon",
        img: project7Img,
        github: "https://github.com/username/mamon-app",
    },
    {
        id: 8,
        titleKG: "Тур",
        titleRU: "Туристическое приложение Тур",
        img: project8Img,
        github: "https://github.com/username/tour-app",
    },
];

function Projects({ lang }) {
    return (
        <section className="projects" id="projects">
            <h2>{lang === "KG" ? "Проекттер" : "Проекты"}</h2>
            <div className="projects-grid">
                {projectsData.map((project) => (
                    <div className="project-card" key={project.id}>
                        <img src={project.img} alt={lang === "KG" ? project.titleKG : project.titleRU} />
                        <h3>{lang === "KG" ? project.titleKG : project.titleRU}</h3>
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="github-btn"
                        >
                            {lang === "KG" ? "GitHubдан көрүү" : "Посмотреть на GitHub"}
                        </a>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Projects;
