import avatar from "../assets/avatar.png";
import ptBR from "./ptBR.json";
import { useEffect, useState } from "react";
import { initIntro } from "./intro";
import "./portfolio.css";

const projects = [
  ["ConectCity", "Desarrollo full-stack", "Un portal de Iguazú donde los vecinos encuentran empleos, alquileres y comercios. Integré suscripciones con Mercado Pago y pedidos para restaurantes.", "React · Firebase · Node.js · Express · Mercado Pago", "https://iguapp.vercel.app/", "Visitar el portal"],
  ["LinkNix", "Inteligencia artificial", "Con mi compañera Lilian Castanha desarrollamos la API y el dashboard de LinkNix. La API recibe tickets de soporte, compara la clasificación de hasta tres modelos de lenguaje y combina sus votos. Evaluamos los resultados con exactitud, recall y F1.", "Java 21 · Spring Boot · Maven · PostgreSQL · API REST", "https://github.com/marcelonv011/linknix_api", "Ver repositorio"],
  ["Copa Kenia", "Tecnología y deporte", "Sitio para seguir el torneo de básquet. Reúne el fixture, los resultados y las posiciones por grupo, con reglas de desempate y cruces de playoffs.", "React · Vite · Firebase · React Router · Tailwind CSS · TanStack Query · Framer Motion", "https://github.com/marcelonv011/copakenianew", "Ver repositorio"],
  ["ToDo en Azure", "Infraestructura como código", "Proyecto académico para crear, actualizar y destruir la infraestructura de una aplicación. El pipeline configura las máquinas y automatiza los respaldos de MongoDB.", "Azure · Terraform · Ansible · Docker Compose · GitHub Actions · MongoDB", "https://github.com/marcelonv011/todo-app", "Ver repositorio"],
  ["Consumidor.gov.br", "Tratamiento y visualización de datos", "Analizamos 307.117 reclamos de marzo de 2026. Preparamos los datos con pandas y construimos un tablero que permite comparar resolución, satisfacción y tiempos de respuesta por segmento de mercado y estado de Brasil.", "Python · Streamlit · pandas · Matplotlib · Seaborn · ETL", "https://github.com/marcelonv011/dashboardtratamento", "Ver repositorio"],
  ["Fightclub", "Cloud y orquestación", "Automatizamos el despliegue del frontend con GitHub Actions: el pipeline publica la imagen Docker en Amazon ECR y actualiza el contenedor en EC2. Configuramos el acceso con IAM, GitHub Secrets y grupos de seguridad. En Minikube desplegamos dos réplicas del frontend, tres de la API y PostgreSQL con almacenamiento persistente.", "AWS EC2 · Amazon ECR · IAM · GitHub Actions · Kubernetes · Minikube · Docker · PostgreSQL · Prisma", "https://github.com/Sono-backdoend/fightclub", "Ver repositorio"],
  ["StagEase API", "Backend y autenticación", "Implementé el inicio de sesión con Keycloak y trabajé en los servicios y las pruebas de instituciones educativas y supervisores.", "Java 17 · Spring Boot 3 · Spring Security · Keycloak · Spring Data JPA · PostgreSQL · Maven · JUnit", "https://github.com/StagEase/stagease_api", "Ver API"],
  ["Aksor", "Educación e investigación", "Con mi equipo diseñamos un sistema de asistencia para clases y eventos con códigos QR dinámicos. Validamos el prototipo con docentes y coordinadores. Nuestro trabajo se publicó en los anales de la XIII Mostra de UniAmérica.", "QR dinámico · Prototipado · Pruebas de usabilidad", "https://uniamerica.br/doc-anais/anais-da-xiii-mostra.pdf#page=98", "Leer publicación"]
];
const skills = [
  ["Interfaces web y móviles","HTML, CSS, JavaScript, TypeScript, React, React Native, Angular, fundamentos de Vue, Tailwind CSS y prototipado en Figma."],
  ["Backend e integración","Java, Spring Boot, Spring Security, Maven, Lombok, Node.js, Express, APIs REST, webhooks y fundamentos de C++."],
  ["Datos e IA","PostgreSQL, MySQL, MongoDB, Firebase, migraciones con Flyway, ETL, Python, pandas, Matplotlib, Seaborn, Streamlit y evaluación de clasificadores."],
  ["Cloud y DevOps","Azure, AWS Lambda, API Gateway, EC2, Linux, Docker, Kubernetes, Terraform, Ansible y CI/CD con GitHub Actions."],
  ["Calidad de software","Pruebas unitarias y de integración con JUnit y Mockito, pruebas de frontend con Jasmine y Karma, Postman y SonarQube."],
  ["Trabajo en equipo","Control de versiones con Git y GitHub, revisión de código, planificación con Scrum y seguimiento de tareas en Kanban."]
];
export default function App() {
  const [language, setLanguage] = useState(() => {
    try { return localStorage.getItem("portfolio-language") === "pt-BR" ? "pt-BR" : "es"; }
    catch { return "es"; }
  });
  const [entered, setEntered] = useState(false);
  const t = text => language === "pt-BR" ? (ptBR[text] ?? text) : text;
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = "Marcelo Nicolás Luján Villalba · " + (language === "es" ? "Ingeniero de Software" : "Engenheiro de Software");
    try { localStorage.setItem("portfolio-language", language); } catch { /* Storage may be disabled. */ }
  }, [language]);
  useEffect(initIntro, []);
  return <>
    <div className="language-bar"><div role="group" aria-label="Idioma">
      <button lang="es" aria-pressed={language === "es"} onClick={() => setLanguage("es")}>Español</button>
      <button lang="pt-BR" aria-pressed={language === "pt-BR"} onClick={() => setLanguage("pt-BR")}>Português</button>
    </div></div>
    <a className="skip" href="#about">{t("Saltar al contenido")}</a>
    <div className="reading-progress" aria-hidden="true"/><header><div className="wrap bar"><a className="brand" href="#about">MV<span>.</span></a><nav aria-label="Principal"><a href="#perfil">{t("Sobre mí")}</a><a href="#proyectos">{t("Proyectos")}</a><a href="#tecnologias">{t("Tecnologías")}</a><a href="#contact">{t("Contacto")}</a></nav></div></header>
    <main>
      <div className="hero-stage"><canvas className="mesh" aria-hidden="true"></canvas><section id="about" className="wrap hero"><div><p className="saludo">{t("Hola, mi nombre es")}</p><h1>Marcelo Nicolás<br/><em>Luján Villalba.</em></h1><p className="profesion">{t("Soy ingeniero en software.")}</p><button className="button enter" type="button" onClick={() => setEntered(true)}>{t(entered ? "Explorar proyectos ↓" : "Saber más de mí ↓")}</button></div></section></div><section className="wrap about-panel" id="perfil"><div className="character"><img src={avatar} alt={t("Mi avatar saludando")}/></div><div><h2>{t("Sobre mí")}</h2><p>{t("Soy ingeniero de software, graduado de UniAmérica. Durante la carrera aprendí a diseñar aplicaciones, modelar bases de datos, probar código y desplegar servicios en la nube. Lo que más disfruto es conectar esas piezas. Me gusta trabajar con Java y Spring Boot para construir APIs y con React para darles una interfaz que la gente pueda usar.")}</p></div><ul className="toolkit" aria-label={t("Tecnologías que uso")}><li>React</li><li>Java</li><li>Spring Boot</li><li>PostgreSQL</li><li>Docker</li><li>AWS</li></ul></section>
      <section className="wrap section" id="proyectos"><h2>{t("Proyectos seleccionados")}</h2><div className="grid">{projects.map(([name,area,description,stack,url,action])=><article key={name} id={name === "Aksor" ? "aksor" : undefined}><p className="label">{t(area)}</p><h3>{t(name)}</h3><p>{t(description)}</p><ul className="tags">{stack.split(" · ").map(tool=><li key={tool}>{t(tool)}</li>)}</ul><div className="actions">{name === "LinkNix" && <a className="link" href="https://linknix.vercel.app/">{t("Abrir dashboard ↗")}</a>}{name === "Consumidor.gov.br" && <a className="link" href="https://marcelonv011-dashboardtratamento-app-suv5rv.streamlit.app/">{t("Explorar tablero ↗")}</a>}{name === "Aksor" && <a className="link" href="https://github.com/marcelonv011/aksorlanding">{t("Ver presentación ↗")}</a>}{url && <a className="link" href={url} aria-label={t(action)+" · "+t(name)}>{t(action)} ↗</a>}</div></article>)}</div></section>
      <aside className="paper wrap"><div><p className="label">{t("Publicación científica")}</p><h2><span className="award" aria-hidden="true">★</span> Revista Pleiade</h2><p>{t("Participé como autor en una publicación científica.")}</p></div><a className="button" href="https://pleiade.uniamerica.br/index.php/pleiade/article/view/1271">{t("Leer el artículo ↗")}</a></aside>
      <section className="wrap section" id="tecnologias"><h2>{t("Conocimientos técnicos")}</h2><dl>{skills.map(([area,items])=><div key={t(area)}><dt>{t(area)}</dt><dd>{t(items)}</dd></div>)}</dl></section>
    </main>
    <footer id="contact"><div className="wrap"><h2>{t("Hablemos.")}</h2><a className="mail" href="mailto:marcelonv011@gmail.com">marcelonv011@gmail.com ↗</a><div className="social"><a href="https://www.linkedin.com/in/marcelo-nicolas-villalba-83bb16269/">LinkedIn ↗</a><a href="https://github.com/marcelonv011">GitHub ↗</a></div></div></footer>
  </>;
}
